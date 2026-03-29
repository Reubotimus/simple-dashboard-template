import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Pie, PieChart, Cell, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const STATUS_COLORS = [
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#6366f1',
  '#8b5cf6',
];

const chartConfig = {
  count: {
    label: 'Requests',
  },
} satisfies ChartConfig;

export function StatusPieChart() {
  const sql = 'SELECT status, COUNT(*) as count FROM nyc_311_requests WHERE status IS NOT NULL GROUP BY status ORDER BY count DESC LIMIT 5';

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">✅</span>
          Request Status
        </CardTitle>
        <CardDescription>Current status breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartWrapper 
          sql={sql}
          loadingComponent={
            <div className="flex items-center justify-center h-[350px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          }
          errorComponent={(error) => (
            <div className="flex items-center justify-center h-[350px]">
              <div className="text-destructive">Error: {error}</div>
            </div>
          )}
        >
          {({ data }) => (
            <>
              <ChartContainer config={chartConfig} className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.rows}
                      dataKey="count"
                      nameKey="status"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={110}
                      paddingAngle={3}
                      label={({ status, value }) => 
                        `${status}: ${value.toLocaleString()}`
                      }
                      labelLine={true}
                    >
                      {data.rows.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {data.rows.map((row, index) => (
                  <div key={row.status} className="flex items-center gap-2 px-3 py-1 bg-muted/50 rounded-full">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: STATUS_COLORS[index % STATUS_COLORS.length] }}
                    />
                    <span className="text-xs font-medium">{row.status}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </ChartWrapper>
      </CardContent>
    </Card>
  );
}
