# Data Visualization with Colorado Cities: A Step-by-Step Learning Journey

## Lesson Plan Overview
This comprehensive lesson plan will guide you through creating interactive data visualizations of Colorado cities, progressively building skills in web development, data visualization, and geospatial mapping.

## Prerequisites
- Basic HTML, CSS, and JavaScript knowledge
- Familiarity with Git and GitHub
- Text editor (VS Code recommended)
- Node.js and npm installed

## Learning Objectives
- Understand data visualization techniques
- Learn to work with D3.js and Leaflet.js
- Create interactive, responsive web applications
- Practice working with geospatial data

## Project Setup (Day 1)

### Step 1: Project Initialization
1. Create a new GitHub repository
2. Clone the repository to your local machine
3. Set up project structure
```bash
mkdir colorado-cities-viz
cd colorado-cities-viz
npm init -y
```

### Step 2: Install Dependencies
```bash
npm install d3@7 leaflet@1.9 datatables.net datatables.net-dt
npm install --save-dev http-server
```

### Step 3: Create Initial Project Files
Create the following files:
- `index.html`: Project landing page
- `README.md`: Project documentation
- `.gitignore`: Ignore node modules and system files
- `src/data/colorado_cities.csv`: City data file

## Data Preparation (Day 2)

### Step 4: Understand the Data
1. Open the `colorado_cities.csv` file
2. Analyze the data structure
   - Columns: City, County, Latitude, Longitude, Population
3. Verify data accuracy using online sources

### Step 5: Data Validation Exercise
- Write a small JavaScript script to:
  - Load the CSV file
  - Validate data types
  - Calculate basic statistics (total population, average city size)

## Visualization 1: Bar Chart (Day 3-4)

### Step 6: HTML Structure for Bar Chart
1. Create `src/bar-chart.html`
2. Include necessary libraries:
   - D3.js
   - DataTables
   - Custom CSS

### Step 7: Bar Chart JavaScript
In `src/js/bar-chart.js`:
1. Load CSV data using D3
2. Create SVG container
3. Implement scales and axes
4. Draw bars representing city populations
5. Add interactivity (hover effects, tooltips)

### Step 8: DataTable Integration
- Add a companion table to the bar chart
- Enable sorting and searching
- Implement population formatting

## Visualization 2: Point Map (Day 5-6)

### Step 9: Leaflet Map Setup
1. Create `src/point-map.html`
2. Include Leaflet.js libraries
3. Initialize map centered on Colorado

### Step 10: City Marker Implementation
- Load city data
- Create markers with:
  - Position based on latitude/longitude
  - Size proportional to population
  - Popup information
- Implement marker clustering

### Step 11: Advanced Map Features
- Add custom map tiles
- Create legend
- Implement zoom and pan controls

## Visualization 3: County Heat Map (Day 7-8)

### Step 12: TopoJSON Preparation
1. Download Colorado counties TopoJSON
2. Process county population data
3. Create color scale for population density

### Step 13: County Choropleth Map
- Use D3.js to render county boundaries
- Color counties based on population
- Add interactive hover effects
- Create map legend

## Styling and Responsiveness (Day 9)

### Step 14: Unified CSS
1. Create `src/css/main.css`
2. Implement responsive design
3. Create consistent color scheme
4. Add media queries for mobile devices

## Deployment and Documentation (Day 10)

### Step 15: GitHub Pages Deployment
1. Enable GitHub Pages
2. Configure repository settings
3. Push final code to GitHub

### Step 16: Project Documentation
Update `README.md` with:
- Project description
- Setup instructions
- Technical details
- Learning outcomes

## Bonus Challenges

### Advanced Interactivity
1. Implement cross-filtering between visualizations
2. Add advanced tooltip information
3. Create animation for data transitions

### Performance Optimization
- Lazy load data
- Optimize SVG and map rendering
- Implement efficient data processing

## Learning Reflection
After completing the project, reflect on:
- New skills acquired
- Challenges overcome
- Areas for further improvement

## Recommended Resources
- D3.js Documentation
- Leaflet.js Tutorials
- TopoJSON Guide
- Data Visualization books

## Grading/Assessment Criteria
- Code quality and organization
- Visualization accuracy
- Interactivity implementation
- Responsive design
- Documentation completeness

## Time Estimate
- Total project time: 10 days
- Approximately 2-3 hours per day

## Final Deliverables
1. GitHub repository
2. Deployed GitHub Pages site
3. Comprehensive README
4. Three interactive visualizations
   - Population Bar Chart
   - City Point Map
   - County Heat Map
