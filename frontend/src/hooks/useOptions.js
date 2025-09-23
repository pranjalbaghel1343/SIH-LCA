import { useState, useEffect } from "react";
import axios from "axios";

export default function useOptions() {
  const [options, setOptions] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/options");
        setOptions(res.data);
      } catch (err) {
        console.error("Failed to fetch options", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOptions();
  }, []);

  return { options, loading };
}
