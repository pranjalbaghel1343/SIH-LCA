import React, { useState, useEffect } from 'react';
import { getLcaData } from '../api/mockApi';
import Table from '../components/ui/Table';
import Select from '../components/ui/Select';
import Card from '../components/ui/Card';

const DatasetExplorerPage = () => {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [filters, setFilters] = useState({
        material: '',
        region: '',
        route: '',
    });

    const uniqueValues = (key) => [...new Set(data.map(item => item[key]))];

    useEffect(() => {
        const fetchData = async () => {
            const result = await getLcaData();
            setData(result);
            setFilteredData(result);
        };
        fetchData();
    }, []);

    useEffect(() => {
        let result = data;
        if (filters.material) {
            result = result.filter(d => d.material === filters.material);
        }
        if (filters.region) {
            result = result.filter(d => d.region === filters.region);
        }
        if (filters.route) {
            result = result.filter(d => d.route === filters.route);
        }
        setFilteredData(result);
    }, [filters, data]);
    
    const handleFilterChange = (filterName, value) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const columns = [
        { header: 'Material', accessor: 'material' },
        { header: 'Route', accessor: 'route' },
        { header: 'Product Category', accessor: 'product_category' },
        { header: 'Region', accessor: 'region' },
        { header: 'Energy (MJ/t)', accessor: 'energy_MJ_per_t' },
        { header: 'CO2 (kg/t)', accessor: 'CO2_kg_per_t' },
        { header: 'Water (m3/t)', accessor: 'water_m3_per_t' },
        { header: 'Scrap %', accessor: 'net_scrap_content_pct' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Dataset Explorer</h1>
            <Card>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <Select 
                        label="Filter by Material"
                        options={[{ value: '', label: 'All Materials' }, ...uniqueValues('material').map(m => ({ value: m, label: m }))]}
                        value={filters.material}
                        onChange={(e) => handleFilterChange('material', e.target.value)}
                    />
                     <Select 
                        label="Filter by Region"
                        options={[{ value: '', label: 'All Regions' }, ...uniqueValues('region').map(r => ({ value: r, label: r }))]}
                        value={filters.region}
                        onChange={(e) => handleFilterChange('region', e.target.value)}
                    />
                     <Select 
                        label="Filter by Route"
                        options={[{ value: '', label: 'All Routes' }, ...uniqueValues('route').map(r => ({ value: r, label: r }))]}
                        value={filters.route}
                        onChange={(e) => handleFilterChange('route', e.target.value)}
                    />
                </div>
            </Card>
            <div className="mt-8">
                <Table columns={columns} data={filteredData} />
            </div>
        </div>
    );
};

export default DatasetExplorerPage;
