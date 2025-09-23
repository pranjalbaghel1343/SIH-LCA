import React, { useState, useEffect } from "react";
import Select from "../components/ui/Select";
import Input from "../components/ui/input";
import Card from "../components/ui/Card";
import ImpactBarChart from "../components/charts/ImpactBarChart";
import MaterialPieChart from "../components/charts/MaterialPieChart";
import { Info, Zap, Droplets, Recycle, Leaf } from "lucide-react";
import usePrediction from "../hooks/usePrediction";

const LCADashboardPage = () => {
  const [selection, setSelection] = useState({
    material: "Steel",
    route: "Primary",
    region: "EU",
    stage: "Cradle-to-gate",
    net_scrap_content_pct: 50,
    throughput: 1,
  });

  const [comparisonMaterials] = useState(["Aluminum", "Copper"]);

  const { loading, results, predict } = usePrediction();

  // Fetch predictions on load or when selection changes
  useEffect(() => {
    predict(selection, "main");
    comparisonMaterials.forEach((mat) => {
      predict(
        {
          material: mat,
          route: "Primary",
          region: "EU",
          stage: "Cradle-to-gate",
          net_scrap_content_pct: 50,
          throughput: 1,
        },
        mat
      );
    });
  }, [selection]);

  const handleSelectionChange = (field, value) => {
    setSelection((prev) => ({ ...prev, [field]: value }));
  };

  // Prepare chart data from predictions
  const allChartData = [
    results["main"] || {
      name: selection.material,
      energy: 0,
      co2: 0,
      water: 0,
    },
    ...comparisonMaterials.map(
      (mat) =>
        results[mat] || {
          name: mat,
          energy: 0,
          co2: 0,
          water: 0,
        }
    ),
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">LCA Dashboard</h1>

      {/* 🔹 Input Section */}
      <Card>
        <h2 className="text-xl font-semibold mb-4">Select Material and Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select
            label="Material"
            options={["Steel", "Aluminum", "Copper"]}
            value={selection.material}
            onChange={(e) => handleSelectionChange("material", e.target.value)}
          />
          <Select
            label="Stage"
            options={["Cradle-to-gate"]}
            value={selection.stage}
            onChange={(e) => handleSelectionChange("stage", e.target.value)}
          />
          <Select
            label="Route"
            options={["Primary", "Secondary", "Mixed", "EAF", "BOF"]}
            value={selection.route}
            onChange={(e) => handleSelectionChange("route", e.target.value)}
          />
          <Select
            label="Region"
            options={["EU", "USA", "Asia", "Global"]}
            value={selection.region}
            onChange={(e) => handleSelectionChange("region", e.target.value)}
          />
          <Input
            label="Net Scrap Content (%)"
            type="number"
            value={selection.net_scrap_content_pct}
            onChange={(e) =>
              handleSelectionChange("net_scrap_content_pct", e.target.value)
            }
          />
        </div>
      </Card>

      {/* 🔹 Results Section */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Cradle-to-Gate LCA Results
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <div className="flex items-center text-secondary mb-2">
              <Zap size={24} className="mr-2" />
              <h3 className="text-lg font-semibold">Energy</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {results["main"]?.energy || "N/A"}
            </p>
            <p className="text-gray-500">MJ / tonne</p>
          </Card>
          <Card>
            <div className="flex items-center text-secondary mb-2">
              <Leaf size={24} className="mr-2" />
              <h3 className="text-lg font-semibold">CO₂ Emissions</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {results["main"]?.co2 || "N/A"}
            </p>
            <p className="text-gray-500">kg / tonne</p>
          </Card>
          <Card>
            <div className="flex items-center text-secondary mb-2">
              <Droplets size={24} className="mr-2" />
              <h3 className="text-lg font-semibold">Water Usage</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {results["main"]?.water || "N/A"}
            </p>
            <p className="text-gray-500">m³ / tonne</p>
          </Card>
          <Card>
            <div className="flex items-center text-secondary mb-2">
              <Recycle size={24} className="mr-2" />
              <h3 className="text-lg font-semibold">Net Scrap %</h3>
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {selection.net_scrap_content_pct}
            </p>
            <p className="text-gray-500">Input Value</p>
          </Card>
        </div>
      </div>

      {/* 🔹 Comparative Charts */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Comparative Analysis
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold mb-4">
                Impact Comparison (CO₂ kg/t)
              </h3>
              <ImpactBarChart data={allChartData} />
            </Card>
          </div>
          <div>
            <Card>
              <h3 className="text-lg font-semibold mb-4">
                Energy Mix (MJ/t)
              </h3>
              <MaterialPieChart data={allChartData} />
            </Card>
          </div>
        </div>
      </div>

      {/* 🔹 Info Note */}
      <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
        <div className="flex">
          <div className="flex-shrink-0">
            <Info className="h-5 w-5 text-blue-500" />
          </div>
          <div className="ml-3">
            <p className="text-sm text-blue-700">
              Results are powered by AI predictions based on ISO 14040/14044
              standards for a "cradle-to-gate" scope (resource extraction →
              factory gate).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LCADashboardPage;
