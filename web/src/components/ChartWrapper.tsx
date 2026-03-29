import { ReactNode } from 'react';
import { useChartData } from '../hooks/useChartData';
import type { ChartData } from '../types/chart';

interface ChartWrapperProps {
  sql: string;
  children: (props: { data: ChartData }) => ReactNode;
  loadingComponent?: ReactNode;
  errorComponent?: (error: string) => ReactNode;
}

export function ChartWrapper({
  sql,
  children,
  loadingComponent,
  errorComponent,
}: ChartWrapperProps) {
  const { data, loading, error } = useChartData(sql);

  if (loading) {
    return (
      <>
        {loadingComponent || (
          <div className="flex items-center justify-center p-8">
            <div className="animate-pulse text-gray-500">Loading chart data...</div>
          </div>
        )}
      </>
    );
  }

  if (error) {
    return (
      <>
        {errorComponent ? (
          errorComponent(error)
        ) : (
          <div className="flex items-center justify-center p-8">
            <div className="text-red-500">Error: {error}</div>
          </div>
        )}
      </>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-gray-500">No data available</div>
      </div>
    );
  }

  return <>{children({ data })}</>;
}
