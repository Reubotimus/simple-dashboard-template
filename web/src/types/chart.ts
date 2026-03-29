export interface ChartDataResponse {
  columns: string[];
  results: any[][];
  row_count: number;
}

export interface ChartData {
  columns: string[];
  rows: Record<string, any>[];
  rowCount: number;
}

export interface ChartError {
  message: string;
}

export interface UseChartDataReturn {
  data: ChartData | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}
