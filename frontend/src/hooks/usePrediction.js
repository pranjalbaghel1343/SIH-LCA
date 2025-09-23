import { useState } from "react";
import axios from "axios";

export default function usePrediction() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState({});

  const predict = async (selection, label = "main") => {
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/calculate", {
        material: selection.material,
        route: selection.route,
        region: selection.region,
        stage: selection.stage || "Cradle-to-gate",
        scrap_pct: selection.net_scrap_content_pct || 50,
        throughput: selection.throughput || 1,
      });

      setResults(prev => ({
        ...prev,
        [label]: { name: selection.material, ...res.data }
      }));
    } catch (err) {
      console.error("Prediction failed", err);
    } finally {
      setLoading(false);
    }
  };

  return { loading, results, predict };
}
