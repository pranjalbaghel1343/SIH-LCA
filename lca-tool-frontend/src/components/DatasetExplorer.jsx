import React, { useState, useMemo } from 'react';
import { dummyData } from '../data/dummyData';
import './DatasetExplorer.css';

const DatasetExplorer = () => {
    const [filters, setFilters] = useState({
        material: '',
        region: '',
        route: '',
    });

    const uniqueValues = useMemo(() => {
        const materials = [...new Set(dummyData.map(item => item.material))];
        const regions = [...new Set(dummyData.map(item => item.region))];
        const routes = [...new Set(dummyData.map(item => item.route))];
        return { materials, regions, routes };
    }, []);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const filteredData = useMemo(() => {
        return dummyData.filter(item => {
            return (filters.material ? item.material === filters.material : true) &&
                   (filters.region ? item.region === filters.region : true) &&
                   (filters.route ? item.route === filters.route : true);
        });
    }, [filters]);

    return (
        <div className="dataset-explorer-container card">
            <h2>Dataset Explorer</h2>
            <p>Filter and explore the Life Cycle Assessment dataset.</p>
            <div className="filters">
                <select name="material" value={filters.material} onChange={handleFilterChange}>
                    <option value="">All Materials</option>
                    {uniqueValues.materials.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
                <select name="region" value={filters.region} onChange={handleFilterChange}>
                    <option value="">All Regions</option>
                    {uniqueValues.regions.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <select name="route" value={filters.route} onChange={handleFilterChange}>
                    <option value="">All Routes</option>
                     {uniqueValues.routes.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Material</th>
                            <th>Route</th>
                            <th>Product Category</th>
                            <th>Energy (MJ/t)</th>
                            <th>CO2 (kg/t)</th>
                            <th>Water (m³/t)</th>
                            <th>Scrap (%)</th>
                            <th>Region</th>
                            <th>Stage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.material}</td>
                                <td>{item.route}</td>
                                <td>{item.product_category}</td>
                                <td>{item.energy_MJ_per_t}</td>
                                <td>{item.CO2_kg_per_t}</td>
                                <td>{item.water_m3_per_t}</td>
                                <td>{item.net_scrap_content_pct ?? 'N/A'}</td>
                                <td>{item.region}</td>
                                <td>{item.stage}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DatasetExplorer;
