// ============================================================================
// CONFIGURATION SECTION
// ============================================================================
// Modify these variables to customize the bar chart behavior and appearance

const CONFIG = {
    // Data source
    dataPath: '../data/colorado_cities.csv',
    
    // Chart display settings
    chartContainer: '#bar-chart',
    citiesPerChart: 20,  // Number of top cities to display in chart
    
    // Chart dimensions and styling
    chartMargin: {
        top: 20,
        right: 30,
        bottom: 100,
        left: 60
    },
    chartHeightRatio: 0.6,  // Height as a ratio of width
    chartMinHeight: 300,
    chartMinWidth: 300,
    
    // Bar chart colors
    barColorScheme: 'Blues',  // D3 color scheme: 'Blues', 'Greens', 'Reds', 'Purples', etc.
    barHoverOpacity: 0.8,
    barBorderColor: '#333',
    barBorderWidth: 2,
    
    // Axis styling
    axisLabelFontSize: '12px',
    axisLabelFontWeight: 'bold',
    axisTickFontSize: '12px',
    xAxisLabelRotation: -45,
    yAxisLabel: 'Population',
    
    // DataTable settings
    tableContainer: '#cities-table',
    tablePageLength: 10,
    tableDefaultSort: [[2, 'desc']],  // [column index, 'asc' or 'desc'] - sorts by Population descending
    tableSearchEnabled: true,
    tablePagingEnabled: true,
    tableInfoEnabled: true,
    
    // Tooltip settings
    tooltipOffsetY: -10,
    tooltipFontWeight: 'bold',
    
    // Responsive behavior
    resizeDebounceMs: 250,
    
    // Debug mode
    debug: true,
    
    // CSV column mappings (handles different column name variations)
    csvColumnMap: {
        city: ['City', 'city', 'NAME', 'name'],
        county: ['County', 'county', 'COUNTY'],
        population: ['Population', 'population', 'POP', 'pop'],
        latitude: ['Latitude', 'latitude', 'LAT', 'lat'],
        longitude: ['Longitude', 'longitude', 'LON', 'lon']
    },
    
    // Data validation
    minPopulationFilter: 0,  // Exclude cities with population below this value
    removeNullValues: true   // Remove records with missing data
};

// ============================================================================
// END CONFIGURATION SECTION
// ============================================================================

const debugLog = (message, data = null) => {
    if (CONFIG.debug) {
        console.log(`[Bar Chart Debug] ${message}`, data || '');
    }
};

const loadCSVData = async () => {
    try {
        debugLog('Loading CSV data');
        const response = await fetch(CONFIG.dataPath);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch CSV: ${response.status}`);
        }
        
        const csvText = await response.text();
        const data = d3.csvParse(csvText);
        
        // Helper function to find column by aliases
        const findColumnValue = (row, aliases) => {
            for (let alias of aliases) {
                if (row[alias] !== undefined) return row[alias];
            }
            return null;
        };
        
        // Parse numeric fields using CONFIG column mappings
        const parsedData = data.map(d => {
            const city = findColumnValue(d, CONFIG.csvColumnMap.city) || '';
            const county = findColumnValue(d, CONFIG.csvColumnMap.county) || '';
            const population = parseInt(findColumnValue(d, CONFIG.csvColumnMap.population) || 0);
            const latitude = parseFloat(findColumnValue(d, CONFIG.csvColumnMap.latitude) || 0);
            const longitude = parseFloat(findColumnValue(d, CONFIG.csvColumnMap.longitude) || 0);
            
            return { city, county, population, latitude, longitude };
        }).filter(d => {
            if (CONFIG.removeNullValues && (!d.city || !d.population)) return false;
            if (d.population < CONFIG.minPopulationFilter) return false;
            return true;
        });
        
        debugLog('CSV data loaded successfully', { count: parsedData.length });
        return parsedData;
    } catch (error) {
        console.error('Error loading CSV data:', error);
        debugLog('Failed to load CSV data', error);
        return [];
    }
};

const createBarChart = (data) => {
    debugLog('Creating bar chart');
    
    // Sort data by population in descending order and take top cities
    const sortedData = data.sort((a, b) => b.population - a.population).slice(0, CONFIG.citiesPerChart);
    
    // Set dimensions using CONFIG
    const margin = CONFIG.chartMargin;
    const containerWidth = document.querySelector(CONFIG.chartContainer).offsetWidth;
    const width = Math.max(containerWidth - margin.left - margin.right, CONFIG.chartMinWidth);
    const height = Math.max(width * CONFIG.chartHeightRatio, CONFIG.chartMinHeight);
    
    // Clear previous chart
    d3.select(CONFIG.chartContainer).selectAll('*').remove();
    
    // Create SVG
    const svg = d3.select(CONFIG.chartContainer)
        .append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    // Create scales
    const xScale = d3.scaleBand()
        .domain(sortedData.map(d => d.city))
        .range([0, width])
        .padding(0.2);
    
    const yScale = d3.scaleLinear()
        .domain([0, d3.max(sortedData, d => d.population)])
        .range([height, 0]);
    
    // Create color scale using CONFIG color scheme
    const colorScale = d3.scaleSequential()
        .domain([0, sortedData.length - 1])
        .interpolator(d3.interpolateBlues);
    
    // Add bars
    svg.selectAll('.bar')
        .data(sortedData, d => d.city)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', d => xScale(d.city))
        .attr('y', d => yScale(d.population))
        .attr('width', xScale.bandwidth())
        .attr('height', d => height - yScale(d.population))
        .attr('fill', (d, i) => colorScale(i))
        .on('mouseover', function(event, d) {
            d3.select(this)
                .attr('opacity', CONFIG.barHoverOpacity)
                .attr('stroke', CONFIG.barBorderColor)
                .attr('stroke-width', CONFIG.barBorderWidth);
            
            // Show tooltip
            svg.append('text')
                .attr('class', 'tooltip')
                .attr('x', xScale(d.city) + xScale.bandwidth() / 2)
                .attr('y', yScale(d.population) + CONFIG.tooltipOffsetY)
                .attr('text-anchor', 'middle')
                .attr('font-weight', CONFIG.tooltipFontWeight)
                .text(d.population.toLocaleString());
        })
        .on('mouseout', function() {
            d3.select(this)
                .attr('opacity', 1)
                .attr('stroke', 'none');
            
            svg.selectAll('.tooltip').remove();
        });
    
    // Add X axis
    const xAxis = d3.axisBottom(xScale);
    svg.append('g')
        .attr('class', 'x-axis')
        .attr('transform', `translate(0,${height})`)
        .call(xAxis)
        .selectAll('text')
        .attr('transform', `rotate(${CONFIG.xAxisLabelRotation})`)
        .style('text-anchor', 'end')
        .style('font-size', CONFIG.axisTickFontSize);
    
    // Add Y axis
    const yAxis = d3.axisLeft(yScale)
        .tickFormat(d => d.toLocaleString());
    svg.append('g')
        .attr('class', 'y-axis')
        .call(yAxis)
        .style('font-size', CONFIG.axisTickFontSize);
    
    // Add Y axis label
    svg.append('text')
        .attr('transform', 'rotate(-90)')
        .attr('y', 0 - margin.left)
        .attr('x', 0 - (height / 2))
        .attr('dy', '1em')
        .style('text-anchor', 'middle')
        .style('font-weight', CONFIG.axisLabelFontWeight)
        .style('font-size', CONFIG.axisLabelFontSize)
        .text(CONFIG.yAxisLabel);
    
    debugLog('Bar chart created successfully');
};

const initializeDataTable = (data) => {
    debugLog('Initializing DataTable');
    
    try {
        // Clear existing table data
        if ($.fn.DataTable.isDataTable(CONFIG.tableContainer)) {
            $(CONFIG.tableContainer).DataTable().destroy();
        }
        
        // Initialize DataTable with data
        const table = $(CONFIG.tableContainer).DataTable({
            data: data,
            columns: [
                { data: 'city', title: 'City' },
                { data: 'county', title: 'County' },
                { 
                    data: 'population', 
                    title: 'Population',
                    render: (data) => data.toLocaleString()
                },
                { 
                    data: 'latitude', 
                    title: 'Latitude',
                    render: (data) => data.toFixed(4)
                },
                { 
                    data: 'longitude', 
                    title: 'Longitude',
                    render: (data) => data.toFixed(4)
                }
            ],
            order: CONFIG.tableDefaultSort,
            pageLength: CONFIG.tablePageLength,
            responsive: true,
            searching: CONFIG.tableSearchEnabled,
            paging: CONFIG.tablePagingEnabled,
            info: CONFIG.tableInfoEnabled,
            dom: '<"top"f>rt<"bottom"lpi>'
        });
        
        debugLog('DataTable initialized successfully', { rowCount: data.length });
        return table;
    } catch (error) {
        console.error('Error initializing DataTable:', error);
        debugLog('Failed to initialize DataTable', error);
    }
};

const initializeVisualization = async () => {
    try {
        debugLog('Starting visualization initialization');
        
        const data = await loadCSVData();
        
        if (data.length === 0) {
            console.warn('No data loaded');
            document.querySelector(CONFIG.chartContainer).innerHTML = '<p>No data available</p>';
            return;
        }
        
        createBarChart(data);
        initializeDataTable(data);
        
        // Handle window resize for responsive chart
        const debouncedResize = _.debounce(() => {
            createBarChart(data);
        }, CONFIG.resizeDebounceMs);
        
        window.addEventListener('resize', debouncedResize);
        
        debugLog('Visualization initialization complete');
    } catch (error) {
        console.error('Error initializing visualization:', error);
        debugLog('Failed to initialize visualization', error);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeVisualization);