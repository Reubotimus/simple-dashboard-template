import { useChartData } from '../hooks/useChartData';
import { ChartWrapper } from './ChartWrapper';
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const agencyChartConfig = {
  count: {
    label: 'Complaints',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

const complaintTypeChartConfig = {
  count: {
    label: 'Complaints',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function ExampleChartWithHook() {
  const { data, loading, error } = useChartData(
    'SELECT agency, COUNT(*) as count FROM nyc_311_requests GROUP BY agency ORDER BY count DESC LIMIT 10'
  );

  if (loading) {
    return (
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🏢</span>
            Complaints by Agency
          </CardTitle>
          <CardDescription>Top 10 agencies by complaint count</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🏢</span>
            Complaints by Agency
          </CardTitle>
          <CardDescription>Top 10 agencies by complaint count</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px]">
            <div className="text-destructive">Error: {error}</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.rows.length === 0) {
    return (
      <Card className="hover:shadow-lg transition-shadow duration-300">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🏢</span>
            Complaints by Agency
          </CardTitle>
          <CardDescription>Top 10 agencies by complaint count</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px]">
            <div className="text-muted-foreground">No data available</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🏢</span>
          Complaints by Agency
        </CardTitle>
        <CardDescription>Top 10 agencies by complaint count</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={agencyChartConfig} className="h-[300px] w-full">
          <BarChart data={data.rows} margin={{ left: 12, right: 12 }}>
            <defs>
              <linearGradient id="barGradient1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-count)" stopOpacity={1}/>
                <stop offset="100%" stopColor="var(--color-count)" stopOpacity={0.6}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.5} />
            <XAxis
              dataKey="agency"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 8)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.toLocaleString()}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="url(#barGradient1)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ChartContainer>
        <div className="mt-4 text-sm text-muted-foreground text-center">
          Total agencies: {data.rowCount}
        </div>
      </CardContent>
    </Card>
  );
}

export function ExampleChartWithWrapper() {
  const sql = 'SELECT complaint_type, COUNT(*) as count FROM nyc_311_requests GROUP BY complaint_type ORDER BY count DESC LIMIT 10';

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">📋</span>
          Complaints by Type
        </CardTitle>
        <CardDescription>Top 10 complaint types</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartWrapper 
          sql={sql}
          loadingComponent={
            <div className="flex items-center justify-center h-[300px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          }
          errorComponent={(error) => (
            <div className="flex items-center justify-center h-[300px]">
              <div className="text-destructive">Error: {error}</div>
            </div>
          )}
        >
          {({ data }) => (
            <>
              <ChartContainer config={complaintTypeChartConfig} className="h-[300px] w-full">
                <BarChart data={data.rows} margin={{ left: 12, right: 12 }}>
                  <defs>
                    <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-count)" stopOpacity={1}/>
                      <stop offset="100%" stopColor="var(--color-count)" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.5} />
                  <XAxis
                    dataKey="complaint_type"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 15)}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.toLocaleString()}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="url(#barGradient2)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ChartContainer>
              <div className="mt-4 text-sm text-muted-foreground text-center">
                Total types: {data.rowCount}
              </div>
            </>
          )}
        </ChartWrapper>
      </CardContent>
    </Card>
  );
}
