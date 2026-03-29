import { useState, useEffect, useCallback } from 'react';
import type { ChartData, ChartDataResponse, UseChartDataReturn } from '../types/chart';

const API_BASE_URL = 'http://localhost:5123';

export function useChartData(sql: string): UseChartDataReturn {
  const [data, setData] = useState<ChartData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!sql) {
      setError('No SQL query provided');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: sql }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const result: ChartDataResponse = await response.json();

      const transformedData: ChartData = {
        columns: result.columns,
        rows: result.results.map((row) => {
          const obj: Record<string, any> = {};
          result.columns.forEach((col, index) => {
            obj[col] = row[index];
          });
          return obj;
        }),
        rowCount: result.row_count,
      };

      setData(transformedData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [sql]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
