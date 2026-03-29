import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const chartConfig = {
  count: {
    label: 'Complaints',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function MonthlyTrendsChart() {
  const sql = `
    SELECT 
      strftime('%Y-%m', created_date) as month,
      COUNT(*) as count 
    FROM nyc_311_requests 
    WHERE created_date IS NOT NULL 
    GROUP BY strftime('%Y-%m', created_date) 
    ORDER BY month DESC 
    LIMIT 12
  `;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📉</span>
          Monthly Trends
        </CardTitle>
        <CardDescription>Complaint volume by month (last 12 months)</CardDescription>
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
            const maxCount = Math.max(...reversedData.map(d => d.count));
            const minCount = Math.min(...reversedData.map(d => d.count));
            const avgCount = reversedData.reduce((sum, d) => sum + d.count, 0) / reversedData.length;
            
            return (
              <>
                <ChartContainer config={chartConfig} className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={reversedData} margin={{ left: 12, right: 12 }}>
                      <defs>
                        <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--color-count)" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="var(--color-count)" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => {
                          const [year, month] = value.split('-');
                          const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                          return `${monthNames[parseInt(month) - 1]} '${year.slice(2)}`;
                        }}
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
                          const [year, month] = value.split('-');
                          const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                                             'July', 'August', 'September', 'October', 'November', 'December'];
                          return `${monthNames[parseInt(month) - 1]} ${year}`;
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="count" 
                        stroke="var(--color-count)" 
                        strokeWidth={3}
                        fill="url(#colorCount)"
                        fillOpacity={1}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center p-2 bg-muted/50 rounded-lg">
                    <div className="text-muted-foreground">Peak</div>
                    <div className="font-semibold text-lg">{maxCount.toLocaleString()}</div>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded-lg">
                    <div className="text-muted-foreground">Average</div>
                    <div className="font-semibold text-lg">{Math.round(avgCount).toLocaleString()}</div>
                  </div>
                  <div className="text-center p-2 bg-muted/50 rounded-lg">
                    <div className="text-muted-foreground">Low</div>
                    <div className="font-semibold text-lg">{minCount.toLocaleString()}</div>
                  </div>
                </div>
              </>
            );
          }}
        </ChartWrapper>
      </CardContent>
    </Card>
  );
}
