import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const chartConfig = {
  count: {
    label: 'Complaints',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

export function HourlyActivityChart() {
  const sql = `
    SELECT 
      CAST(strftime('%H', created_date) AS INTEGER) as hour,
      COUNT(*) as count 
    FROM nyc_311_requests 
    WHERE created_date IS NOT NULL 
    GROUP BY hour 
    ORDER BY hour
  `;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">⏰</span>
          Hourly Activity Pattern
        </CardTitle>
        <CardDescription>When complaints are filed throughout the day</CardDescription>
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
            const peakHour = data.rows.reduce((max, row) => row.count > max.count ? row : max, data.rows[0]);
            const quietHour = data.rows.reduce((min, row) => row.count < min.count ? row : min, data.rows[0]);
            
            return (
              <>
                <ChartContainer config={chartConfig} className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data.rows} margin={{ left: 12, right: 12 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis
                        dataKey="hour"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        tickFormatter={(value) => {
                          const hour = parseInt(value);
                          if (hour === 0) return '12 AM';
                          if (hour === 12) return '12 PM';
                          return hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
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
                          const hour = parseInt(value);
                          if (hour === 0) return '12:00 AM';
                          if (hour === 12) return '12:00 PM';
                          return hour < 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`;
                        }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="var(--color-count)" 
                        strokeWidth={3}
                        dot={{ fill: 'var(--color-count)', r: 4 }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
                <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                    <div className="text-muted-foreground">Peak Hour</div>
                    <div className="font-semibold text-lg text-green-600 dark:text-green-400">
                      {peakHour.hour}:00 ({peakHour.count.toLocaleString()})
                    </div>
                  </div>
                  <div className="text-center p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                    <div className="text-muted-foreground">Quietest Hour</div>
                    <div className="font-semibold text-lg text-blue-600 dark:text-blue-400">
                      {quietHour.hour}:00 ({quietHour.count.toLocaleString()})
                    </div>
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
