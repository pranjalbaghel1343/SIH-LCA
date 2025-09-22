import React, { useState } from 'react';
import useLcaData from '../hooks/useLcaData';
import Select from '../components/ui/Select';
import Input from '../components/ui/input';
import Card from '../components/ui/Card';
import ImpactBarChart from '../components/charts/ImpactBarChart';
import MaterialPieChart from '../components/charts/MaterialPieChart';
import { Info, Zap, Droplets, Recycle, Leaf } from 'lucide-react';

const LCADashboardPage = () => {
    const { data, uniqueValues, getFilteredData } = useLcaData();
    const [selection, setSelection] = useState({
        material: 'Steel',
        product_category: 'Slab',
        route: 'Primary',
        region: 'EU',
    });
    
    const [comparisonMaterials, setComparisonMaterials] = useState(['Aluminum', 'Copper']);

    const handleSelectionChange = (field, value) => {
        setSelection(prev => ({ ...prev, [field]: value }));
    };

    const selectedData = getFilteredData(selection)[0] || {};
    
    const comparisonData = comparisonMaterials.map(mat => {
        const data = getFilteredData({ material: mat })[0];
        return { name: mat, ...data };
    });
    
    const allChartData = [
      { name: selection.material, ...selectedData },
      ...comparisonData
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">LCA Dashboard</h1>
            
            <Card>
                <h2 className="text-xl font-semibold mb-4">Select Material and Process</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Select label="Material" options={uniqueValues('material')} value={selection.material} onChange={e => handleSelectionChange('material', e.target.value)} />
                    <Select label="Stage" options={uniqueValues('stage')} value={selection.stage} onChange={e => handleSelectionChange('stage', e.target.value)} />
                    <Select label="Route" options={uniqueValues('route')} value={selection.route} onChange={e => handleSelectionChange('route', e.target.value)} />
                    <Select label="Region" options={uniqueValues('region')} value={selection.region} onChange={e => handleSelectionChange('region', e.target.value)} />
                    <Input label="Net Scrap Content (%)" type="number" value={selection.net_scrap_content_pct} onChange={e => handleSelectionChange('net_scrap_content_pct', e.target.value)} />

                </div>
            </Card>

            <div className="mt-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Cradle-to-Gate LCA Results</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card>
                        <div className="flex items-center text-secondary mb-2">
                            <Zap size={24} className="mr-2"/>
                            <h3 className="text-lg font-semibold">Energy</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-800">{selectedData.energy_MJ_per_t || 'N/A'}</p>
                        <p className="text-gray-500">MJ / tonne</p>
                    </Card>
                     <Card>
                        <div className="flex items-center text-secondary mb-2">
                            <Leaf size={24} className="mr-2"/>
                            <h3 className="text-lg font-semibold">CO₂ Emissions</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-800">{selectedData.CO2_kg_per_t || 'N/A'}</p>
                        <p className="text-gray-500">kg / tonne</p>
                    </Card>
                     <Card>
                        <div className="flex items-center text-secondary mb-2">
                            <Droplets size={24} className="mr-2"/>
                            <h3 className="text-lg font-semibold">Water Usage</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-800">{selectedData.water_m3_per_t || 'N/A'}</p>
                        <p className="text-gray-500">m³ / tonne</p>
                    </Card>
                     <Card>
                        <div className="flex items-center text-secondary mb-2">
                            <Recycle size={24} className="mr-2"/>
                            <h3 className="text-lg font-semibold">Net Scrap %</h3>
                        </div>
                        <p className="text-3xl font-bold text-gray-800">{selectedData.net_scrap_content_pct || 'N/A'}</p>
                        <p className="text-gray-500">Predicted Value</p>
                    </Card>
                </div>
            </div>

            <div className="mt-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Comparative Analysis</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <Card>
                          <h3 className="text-lg font-semibold mb-4">Impact Comparison (CO₂ kg/t)</h3>
                          <ImpactBarChart data={allChartData} />
                      </Card>
                    </div>
                    <div>
                      <Card>
                          <h3 className="text-lg font-semibold mb-4">Energy Mix (MJ/t)</h3>
                          <MaterialPieChart data={allChartData} />
                      </Card>
                    </div>
                </div>
            </div>

            <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <Info className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-blue-700">
                            Results are based on ISO 14040/14044 standards for a "cradle-to-gate" scope. This includes processes from resource extraction to the point where the product leaves the factory gate.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LCADashboardPage;
