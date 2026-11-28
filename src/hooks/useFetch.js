// Name: YOUR NAME | Registration No: YOUR REGISTRATION NUMBER
import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    async function loadData() {
      try {
        setLoading(true);
        const response = await fetch(url);
        if (!response.ok) throw new Error("Could not load courses.");
        const result = await response.json();
        if (isActive) {
          setData(result);
          setError("");
        }
      } catch (err) {
        if (isActive) setError(err.message || "Something went wrong.");
      } finally {
        if (isActive) setLoading(false);
      }
    }

    loadData();
    return () => {
      isActive = false;
    };
  }, [url]);

  return { data, loading, error };
}