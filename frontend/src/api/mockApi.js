// This file simulates a backend API.
// In a real application, you would replace this with actual API calls to your FastAPI/Flask backend.

const MOCK_DATA = [
    { material: 'Steel', route: 'Primary', product_category: 'Slab', energy_MJ_per_t: 20000, CO2_kg_per_t: 1800, water_m3_per_t: 3.0, net_scrap_content_pct: 5, region: 'EU', stage: 'Cradle-to-Gate' },
    { material: 'Steel', route: 'Secondary', product_category: 'Slab', energy_MJ_per_t: 5000, CO2_kg_per_t: 400, water_m3_per_t: 1.0, net_scrap_content_pct: 90, region: 'EU', stage: 'Cradle-to-Gate' },
    { material: 'Steel', route: 'Primary', product_category: 'Billet', energy_MJ_per_t: 21000, CO2_kg_per_t: 1900, water_m3_per_t: 3.2, net_scrap_content_pct: 4, region: 'Asia', stage: 'Cradle-to-Gate' },
    { material: 'Aluminum', route: 'Primary', product_category: 'Ingot', energy_MJ_per_t: 150000, CO2_kg_per_t: 12000, water_m3_per_t: 20.0, net_scrap_content_pct: 0, region: 'Global', stage: 'Cradle-to-Gate' },
    { material: 'Aluminum', route: 'Secondary', product_category: 'Ingot', energy_MJ_per_t: 7500, CO2_kg_per_t: 600, water_m3_per_t: 1.5, net_scrap_content_pct: 95, region: 'Global', stage: 'Cradle-to-Gate' },
    { material: 'Copper', route: 'Primary', product_category: 'Cathode', energy_MJ_per_t: 35000, CO2_kg_per_t: 2500, water_m3_per_t: 10.0, net_scrap_content_pct: null, region: 'SA', stage: 'Cradle-to-Gate' },
    { material: 'Copper', route: 'Secondary', product_category: 'Cathode', energy_MJ_per_t: 8000, CO2_kg_per_t: 700, water_m3_per_t: 2.0, net_scrap_content_pct: 85, region: 'SA', stage: 'Cradle-to-Gate' },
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
