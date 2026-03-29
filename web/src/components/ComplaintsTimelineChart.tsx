import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const chartConfig = {
  count: {
    label: 'Complaints',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function ComplaintsTimelineChart() {
  const sql = `
    SELECT 
      DATE(created_date) as date,
      COUNT(*) as count 
    FROM nyc_311_requests 
    WHERE created_date IS NOT NULL 
    GROUP BY DATE(created_date) 
    ORDER BY date DESC 
    LIMIT 90
  `;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📈</span>
          Daily Complaints Timeline
        </CardTitle>
        <CardDescription>Last 90 days of complaint activity</CardDescription>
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
          {({ data }) => {
            const reversedData = [...data.rows].reverse();
            
            return (
              <>
                <ChartContainer config={chartConfig} className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={reversedData} margin={{ left: 12, right: 12 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="date"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => {
                          const date = new Date(value);
                          return `${date.getMonth() + 1}/${date.getDate()}`;
                        }}
                        interval="preserveStartEnd"
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tickFormatter={(value) => value.toLocaleString()}
                      />
                      <ChartTooltip 
                        content={<ChartTooltipContent />}
                        labelFormatter={(value) => {
                          const date = new Date(value);
                          return date.toLocaleDateString();
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="var(--color-count)" 
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="mt-4 text-sm text-muted-foreground text-center">
                  Showing {data.rowCount} days of data
                </div>
              </>
            );
          }}
        </ChartWrapper>
      </CardContent>
    </Card>
  );
}
