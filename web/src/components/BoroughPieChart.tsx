import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Pie, PieChart, Cell, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const BOROUGH_COLORS = [
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#f59e0b',
  '#10b981',
];

const chartConfig = {
  count: {
    label: 'Complaints',
  },
} satisfies ChartConfig;

export function BoroughPieChart() {
  const sql = 'SELECT borough, COUNT(*) as count FROM nyc_311_requests WHERE borough IS NOT NULL AND borough != "" GROUP BY borough ORDER BY count DESC';

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🗽</span>
          Complaints by Borough
        </CardTitle>
        <CardDescription>Distribution across NYC boroughs</CardDescription>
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
                      nameKey="borough"
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      label={({ borough, percent }) => 
                        `${borough}: ${(percent * 100).toFixed(1)}%`
                      }
                    >
                      {data.rows.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={BOROUGH_COLORS[index % BOROUGH_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
              <div className="mt-4 text-sm text-muted-foreground text-center">
                {data.rows.length} boroughs • {data.rows.reduce((sum, row) => sum + row.count, 0).toLocaleString()} total complaints
              </div>
            </>
          )}
        </ChartWrapper>
      </CardContent>
    </Card>
  );
}
