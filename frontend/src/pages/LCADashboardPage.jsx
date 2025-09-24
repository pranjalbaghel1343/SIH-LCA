import React, { useState, useEffect } from "react";
import Select from "../components/ui/Select";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import ImpactBarChart from "../components/charts/ImpactBarChart";
import MaterialPieChart from "../components/charts/MaterialPieChart";
import AnalysisLineChart from "../components/charts/AnalysisLineChart";

import { 
  Info, Zap, Droplets, Recycle, Leaf, Download, BarChart2 
} from "lucide-react";

import useOptions from "../hooks/useOptions";
import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

const LCADashboardPage = () => {
  const { options, loading } = useOptions();

  const [selection, setSelection] = useState({
    material: "", route: "", region: "", stage: "",
    scrap_pct: 50, throughput: 1,
  });

  const [results, setResults] = useState({
    energy: null, co2: null, water: null,
    energy_score: null, co2_score: null, water_score: null,
  });

  const [comparisonMaterials, setComparisonMaterials] = useState([
    "Aluminum", "Copper",
  ]);

  // --- Scrap analysis state ---
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // --- API: Calculate LCA values ---
  useEffect(() => {
    if (selection.material && selection.route && selection.region && selection.stage) {
      axios.post(`${API_BASE}/api/calculate`, selection)
        .then((res) => setResults(res.data))
        .catch((err) => console.error("❌ Prediction error:", err));
    }
  }, [selection]);

  // --- Load default dropdowns ---
  useEffect(() => {
    if (!loading && options.material?.length > 0) {
      setSelection((prev) => ({
        ...prev,
        material: options.material[0],
        route: options.route[0],
        region: options.region[0],
        stage: options.stage[0],
      }));
    }
  }, [options, loading]);

  // --- Handle dropdown/input changes ---
  const handleSelectionChange = (field, value) => {
    setSelection((prev) => ({ ...prev, [field]: value }));
    if (field !== "scrap_pct" && field !== "throughput") {
      setAnalysisData(null); // reset scrap analysis when main input changes
    }
  };

  // --- Download report ---
  const handleDownloadReport = () => {
    axios({
      url: `${API_BASE}/api/generate-report`,
      method: "POST",
      responseType: "blob",
      data: selection,
    })
      .then((response) => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "LCA_Report.pdf");
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      })
      .catch((err) => console.error("❌ Report generation error:", err));
  };

  // --- Scrap content analysis ---
  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    axios.post(`${API_BASE}/api/scrap-analysis`, selection)
      .then((res) => setAnalysisData(res.data))
      .catch((err) => console.error("❌ Analysis error:", err))
      .finally(() => setIsAnalyzing(false));
  };

  // --- Score display component ---
  const ScoreDisplay = ({ score }) => {
    if (!score || score === "N/A") return null;

    let colorClass = "text-gray-500";
    switch (score) {
      case "Excellent": colorClass = "text-green-600"; break;
      case "Good": colorClass = "text-blue-600"; break;
      case "Moderate": colorClass = "text-yellow-600"; break;
      case "High Impact": colorClass = "text-red-600"; break;
      default: break;
    }
    return <p className={`text-xl font-bold mt-2 ${colorClass}`}>{score}</p>;
  };

  // --- Mock comparison chart data ---
  const allChartData = [
    { name: selection.material, ...results },
    ...comparisonMaterials.map((mat) => ({
      name: mat,
      energy: Math.random() * 100,
      co2: Math.random() * 100,
      water: Math.random() * 50,
    })),
  ];

  if (loading) return <div>Loading options...</div>;

  return (
    <div className="p-6">
      {/* --- HEADER --- */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">LCA Dashboard</h1>
        <button 
          onClick={handleDownloadReport}
          className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
        >
          <Download size={20} className="mr-2" /> Download Report
        </button>
      </div>

      {/* --- INPUT FORM --- */}
      <Card className="p-4 mb-6">
        <h2 className="text-xl font-semibold mb-4">Select Material and Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Select label="Material" options={options.material.map((o) => ({ label: o, value: o }))} value={selection.material} onChange={(e) => handleSelectionChange("material", e.target.value)} />
          <Select label="Stage" options={options.stage.map((o) => ({ label: o, value: o }))} value={selection.stage} onChange={(e) => handleSelectionChange("stage", e.target.value)} />
          <Select label="Route" options={options.route.map((o) => ({ label: o, value: o }))} value={selection.route} onChange={(e) => handleSelectionChange("route", e.target.value)} />
          <Select label="Region" options={options.region.map((o) => ({ label: o, value: o }))} value={selection.region} onChange={(e) => handleSelectionChange("region", e.target.value)} />
          <Input label="Scrap Content (%)" type="number" value={selection.scrap_pct} onChange={(e) => handleSelectionChange("scrap_pct", Number(e.target.value))} />
          <Input label="Throughput" type="number" value={selection.throughput} onChange={(e) => handleSelectionChange("throughput", Number(e.target.value))} />
        </div>
      </Card>

      {/* --- RESULTS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center text-secondary mb-2">
            <Zap size={24} className="mr-2" />
            <h3 className="text-lg font-semibold">Energy</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{results.energy !== null ? results.energy.toFixed(2) : "N/A"}</p>
          <p className="text-gray-500">MJ / tonne</p>
          <ScoreDisplay score={results.energy_score} />
        </Card>
        <Card>
          <div className="flex items-center text-secondary mb-2">
            <Leaf size={24} className="mr-2" />
            <h3 className="text-lg font-semibold">CO₂ Emissions</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{results.co2 !== null ? results.co2.toFixed(2) : "N/A"}</p>
          <p className="text-gray-500">kg / tonne</p>
          <ScoreDisplay score={results.co2_score} />
        </Card>
        <Card>
          <div className="flex items-center text-secondary mb-2">
            <Droplets size={24} className="mr-2" />
            <h3 className="text-lg font-semibold">Water Usage</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{results.water !== null ? results.water.toFixed(2) : "N/A"}</p>
          <p className="text-gray-500">m³ / tonne</p>
          <ScoreDisplay score={results.water_score} />
        </Card>
        <Card>
          <div className="flex items-center text-secondary mb-2">
            <Recycle size={24} className="mr-2" />
            <h3 className="text-lg font-semibold">Scrap %</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{selection.scrap_pct}</p>
          <p className="text-gray-500">Input Value</p>
        </Card>
      </div>

      {/* --- SCRAP WHAT-IF ANALYSIS --- */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">What-If: Scrap Content Analysis</h2>
        <Card className="p-4">
          <p className="mb-4 text-gray-600">
            Based on your current selections, this tool simulates the impact of varying scrap content (1% → 100%). Helps find the optimal sustainability balance.
          </p>
          <button 
            onClick={handleRunAnalysis}
            disabled={isAnalyzing || !selection.material}
            className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg flex items-center hover:bg-green-700 disabled:bg-gray-400 transition-colors"
          >
            <BarChart2 size={20} className="mr-2" />
            {isAnalyzing ? "Analyzing..." : "Run Scrap Impact Analysis"}
          </button>

          {analysisData && (
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1 p-2">
                <h3 className="text-lg font-semibold mb-2 text-center">CO₂ vs. Scrap %</h3>
                <AnalysisLineChart data={analysisData} yKey="co2" yLabel="CO₂ (kg/t)" color="#d9534f" />
              </Card>
              <Card className="lg:col-span-1 p-2">
                <h3 className="text-lg font-semibold mb-2 text-center">Energy vs. Scrap %</h3>
                <AnalysisLineChart data={analysisData} yKey="energy" yLabel="Energy (MJ/t)" color="#f0ad4e" />
              </Card>
              <Card className="lg:col-span-1 p-2">
                <h3 className="text-lg font-semibold mb-2 text-center">Water vs. Scrap %</h3>
                <AnalysisLineChart data={analysisData} yKey="water" yLabel="Water (m³/t)" color="#5bc0de" />
              </Card>
            </div>
          )}
        </Card>
      </div>

      {/* --- COMPARATIVE ANALYSIS --- */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Comparative Analysis</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold mb-4">Impact Comparison (CO₂ kg/t) , water (m³ / tonne) and  energy (MJ / tonne)</h3>
              <ImpactBarChart data={allChartData} />
            </Card>
          </div>
          {/* <div>
            <Card>
              <h3 className="text-lg font-semibold mb-4">Energy Mix (MJ/t)</h3>
              <MaterialPieChart data={allChartData} />
            </Card>
          </div> */}
        </div>
      </div>

      {/* --- INFO NOTE --- */}
      <div className="mt-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
        <div className="flex">
          <Info className="h-5 w-5 text-blue-500" />
          <div className="ml-3">
            <p className="text-sm text-blue-700">
              Results follow ISO 14040/14044 standards for a "cradle-to-gate" scope.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LCADashboardPage;
