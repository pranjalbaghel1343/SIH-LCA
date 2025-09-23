// This file simulates a backend API.
// In a real application, you would replace this with actual API calls to your FastAPI/Flask backend.

const MOCK_DATA = [
  { material: 'Steel', route: 'BOF', product_category: 'Steel Sections', energy_MJ_per_t: 21800, CO2_kg_per_t: 1920, water_m3_per_t: 8, net_scrap_content_pct: 56, region: 'Global', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'BOF', product_category: 'Steel Sections', energy_MJ_per_t: 21800, CO2_kg_per_t: 1920, water_m3_per_t: 8, net_scrap_content_pct: 56, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'EAF', product_category: 'Hot-rolled Coil', energy_MJ_per_t: 14800, CO2_kg_per_t: 1140, water_m3_per_t: 5, net_scrap_content_pct: 90, region: 'Global', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'EAF', product_category: 'Hot-rolled Coil', energy_MJ_per_t: 14800, CO2_kg_per_t: 1140, water_m3_per_t: 5, net_scrap_content_pct: 90, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'EAF', product_category: 'Crude Steel', energy_MJ_per_t: null, CO2_kg_per_t: 1890, water_m3_per_t: null, net_scrap_content_pct: 70, region: 'Global', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'EAF', product_category: 'Crude Steel', energy_MJ_per_t: null, CO2_kg_per_t: 1890, water_m3_per_t: null, net_scrap_content_pct: 70, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'BOF', product_category: 'Hot-dip galvanized coil', energy_MJ_per_t: 23000, CO2_kg_per_t: 2000, water_m3_per_t: 9, net_scrap_content_pct: 50, region: 'Global', stage: 'Cradle-to-gate' },
  { material: 'Steel', route: 'BOF', product_category: 'Hot-dip galvanized coil', energy_MJ_per_t: 23000, CO2_kg_per_t: 2000, water_m3_per_t: 9, net_scrap_content_pct: 50, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Aluminum', route: 'Primary', product_category: 'Unwrought Primary', energy_MJ_per_t: null, CO2_kg_per_t: 14520, water_m3_per_t: 15, net_scrap_content_pct: 0, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Aluminum', route: 'Secondary', product_category: 'Unwrought Secondary', energy_MJ_per_t: null, CO2_kg_per_t: 2460, water_m3_per_t: 3, net_scrap_content_pct: 95, region: 'USA', stage: 'Cradle-to-gate' },
  { material: 'Aluminum', route: 'Mixed', product_category: 'Extruded products', energy_MJ_per_t: null, CO2_kg_per_t: 12000, water_m3_per_t: 6, net_scrap_content_pct: 60, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Copper', route: 'Primary', product_category: 'Refined Copper Primary', energy_MJ_per_t: 50000, CO2_kg_per_t: 3800, water_m3_per_t: 10, net_scrap_content_pct: 0, region: 'Global', stage: 'Cradle-to-gate' },
  { material: 'Copper', route: 'Secondary', product_category: 'Refined Copper Secondary', energy_MJ_per_t: 12000, CO2_kg_per_t: 900, water_m3_per_t: 2, net_scrap_content_pct: 85, region: 'Asia', stage: 'Cradle-to-gate' },
  { material: 'Copper', route: 'Primary', product_category: 'Copper Wire Primary', energy_MJ_per_t: 52000, CO2_kg_per_t: 4000, water_m3_per_t: 12, net_scrap_content_pct: 0, region: 'USA', stage: 'Cradle-to-gate' },
  { material: 'Copper', route: 'Secondary', product_category: 'Copper Wire Secondary', energy_MJ_per_t: 12500, CO2_kg_per_t: 950, water_m3_per_t: 2, net_scrap_content_pct: 90, region: 'Europe', stage: 'Cradle-to-gate' },
  { material: 'Copper', route: 'Primary', product_category: 'Copper Tubes Primary', energy_MJ_per_t: 51000, CO2_kg_per_t: 3900, water_m3_per_t: 11, net_scrap_content_pct: 0, region: 'Asia', stage: 'Cradle-to-gate' },
  { material: 'Copper', route: 'Secondary', product_category: 'Copper Tubes Secondary', energy_MJ_per_t: 12300, CO2_kg_per_t: 920, water_m3_per_t: 2, net_scrap_content_pct: 88, region: 'Global', stage: 'Cradle-to-gate' },
];



// Simulate fetching the entire dataset
export const getLcaData = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Simulate ML model filling missing values
      const processedData = MOCK_DATA.map(item => {
        if (item.material === 'Copper' && item.route === 'Primary' && item.net_scrap_content_pct === null) {
          // This is where the ML model prediction would be used. We'll hardcode it for the demo.
          return { ...item, net_scrap_content_pct: 15 };
        }
        return item;
      });
      resolve(processedData);
    }, 500); // Simulate network delay
  });
};

// Simulate getting filter options
export const getFilterOptions = async () => {
    const data = await getLcaData();
    const materials = [...new Set(data.map(item => item.material))];
    const routes = [...new Set(data.map(item => item.route))];
    const regions = [...new Set(data.map(item => item.region))];
    const product_categories = [...new Set(data.map(item => item.product_category))];
    return { materials, routes, regions, product_categories };
};
