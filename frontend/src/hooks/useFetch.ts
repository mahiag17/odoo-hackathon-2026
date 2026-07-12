import { useEffect, useState } from "react";
import { api } from "../services/api";

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api
      .get<T>(url)
      .then((response) => setData(response.data))
      .catch((err) => setError(err.response?.data?.error?.message || err.message || "Fetch failed"))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}
