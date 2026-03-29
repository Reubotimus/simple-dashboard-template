import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Pie, PieChart, Cell, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  '#8b5cf6',
  '#ec4899',
  '#f59e0b',
  '#10b981',
  '#06b6d4',
];

const chartConfig = {
  count: {
    label: 'Complaints',
  },
} satisfies ChartConfig;

export function ComplaintsPieChart() {
  const sql = 'SELECT complaint_type, COUNT(*) as count FROM nyc_311_requests GROUP BY complaint_type ORDER BY count DESC LIMIT 8';

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📊</span>
          Complaint Type Distribution
        </CardTitle>
        <CardDescription>Top 8 complaint types by volume</CardDescription>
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
                      nameKey="complaint_type"
                      cx="50%"
                      cy="50%"
                      outerRadius={110}
                      label={({ complaint_type, percent }) => 
                        `${complaint_type.slice(0, 12)}: ${(percent * 100).toFixed(0)}%`
                      }
                      labelLine={true}
                    >
                      {data.rows.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="mt-4 text-sm text-muted-foreground text-center">
                Total complaints analyzed: {data.rowCount.toLocaleString()}
              </div>
            </>
          )}
        </ChartWrapper>
      </CardContent>
    </Card>
  );
}
