import React, { useState, useEffect } from 'react';
import { dummyData } from '../data/dummyData';
import './LCADashboard.css';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const LCADashboard = () => {
    const [material, setMaterial] = useState('Steel');
    const [route, setRoute] = useState('Primary');
    const [region, setRegion] = useState('Europe');
    const [productCategory, setProductCategory] = useState('Construction');
    const [results, setResults] = useState(null);

    const uniqueValues = {
        materials: [...new Set(dummyData.map(item => item.material))],
        routes: [...new Set(dummyData.map(item => item.route))],
        regions: [...new Set(dummyData.map(item => item.region))],
        productCategories: [...new Set(dummyData.map(item => item.product_category))],
    };
    
    // This simulates fetching data and running calculations
    useEffect(() => {
        const findData = () => {
            const found = dummyData.find(d => 
                d.material === material &&
                d.route === route &&
                d.region === region &&
                d.product_category === productCategory
            );
            
            if (found) {
                // In a real app, this would call the ML model for missing values
                const scrap = found.net_scrap_content_pct ?? 15; // Mocked ML prediction
                setResults({...found, net_scrap_content_pct: scrap });
            } else {
                setResults(null);
            }
        };
        
        findData();
    }, [material, route, region, productCategory]);

    const barChartData = {
        labels: ['Energy (MJ/t)', 'CO2 (kg/t)', 'Water (m³/t)'],
        datasets: [{
            label: 'Environmental Impact',
            data: results ? [results.energy_MJ_per_t, results.CO2_kg_per_t, results.water_m3_per_t] : [0,0,0],
            backgroundColor: ['rgba(255, 99, 132, 0.5)', 'rgba(54, 162, 235, 0.5)', 'rgba(75, 192, 192, 0.5)'],
            borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)', 'rgba(75, 192, 192, 1)'],
            borderWidth: 1,
        }]
    };
    
    const pieChartData = {
        labels: ['Primary Material', 'Net Scrap Content'],
        datasets: [{
            data: results ? [100 - results.net_scrap_content_pct, results.net_scrap_content_pct] : [100, 0],
            backgroundColor: ['rgba(255, 159, 64, 0.5)', 'rgba(153, 102, 255, 0.5)'],
            borderColor: ['rgba(255, 159, 64, 1)', 'rgba(153, 102, 255, 1)'],
            borderWidth: 1,
        }]
    };


    return (
        <div className="lca-dashboard-container">
            <div className="card inputs-card">
                <h2>LCA Dashboard</h2>
                <p>Select your parameters to calculate the environmental impact.</p>
                 <div className="lca-filters">
                    <label>Material: <select value={material} onChange={e => setMaterial(e.target.value)}>
                        {uniqueValues.materials.map(m => <option key={m} value={m}>{m}</option>)}
                    </select></label>
                    <label>Route: <select value={route} onChange={e => setRoute(e.target.value)}>
                         {uniqueValues.routes.map(r => <option key={r} value={r}>{r}</option>)}
                    </select></label>
                    <label>Region: <select value={region} onChange={e => setRegion(e.target.value)}>
                        {uniqueValues.regions.map(r => <option key={r} value={r}>{r}</option>)}
                    </select></label>
                    <label>Product Category: <select value={productCategory} onChange={e => setProductCategory(e.target.value)}>
                        {uniqueValues.productCategories.map(p => <option key={p} value={p}>{p}</option>)}
                    </select></label>
                </div>
            </div>

            {results ? (
                <div className="results-section">
                    <div className="card results-card">
                       <h3>Cradle-to-Gate LCA Results</h3>
                        <div className="metrics-grid">
                            <div className="metric-box">
                                <h4>Energy Consumption</h4>
                                <p>{results.energy_MJ_per_t} <span>MJ/t</span></p>
                            </div>
                             <div className="metric-box">
                                <h4>CO₂ Emissions</h4>
                                <p>{results.CO2_kg_per_t} <span>kg/t</span></p>
                            </div>
                             <div className="metric-box">
                                <h4>Water Usage</h4>
                                <p>{results.water_m3_per_t} <span>m³/t</span></p>
                            </div>
                            <div className="metric-box">
                                <h4>Net Scrap Content</h4>
                                <p>{results.net_scrap_content_pct}%</p>
                                <small>(Predicted value)</small>
                            </div>
                        </div>
                    </div>
                    <div className="card charts-card">
                        <h3>Visualizations</h3>
                        <div className="charts-grid">
                            <div className="chart-container">
                               <h4>Impact Comparison</h4>
                                <Bar data={barChartData} options={{ responsive: true, plugins: { legend: { display: false }}}} />
                            </div>
                            <div className="chart-container">
                               <h4>Material Composition</h4>
                                <Pie data={pieChartData} options={{ responsive: true }}/>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="card no-results-card">
                    <p>No data available for the selected combination. Please adjust your filters.</p>
                </div>
            )}
        </div>
    );
};

export default LCADashboard;
