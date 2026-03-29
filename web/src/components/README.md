# Chart Wrapper System

A reusable chart data fetching system with custom hook and wrapper component for shadcn charts.

## Architecture

The system consists of:
- **useChartData hook**: Custom hook for fetching data from Flask API
- **ChartWrapper component**: Optional wrapper component with built-in loading/error states
- **TypeScript types**: Strongly typed interfaces for API responses and chart data

## Usage

### Option 1: Direct Hook Usage (Recommended for Custom UI)

```tsx
import { useChartData } from '../hooks/useChartData';

function MyChart() {
  const { data, loading, error } = useChartData(
    'SELECT category, COUNT(*) as count FROM complaints GROUP BY category'
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>No data</div>;

  return (
    <ChartContainer>
      {/* Your shadcn chart component using data.rows */}
      {data.rows.map(row => (
        <div key={row.category}>{row.category}: {row.count}</div>
      ))}
    </ChartContainer>
  );
}
```

### Option 2: ChartWrapper Component (Cleaner for Simple Cases)

```tsx
import { ChartWrapper } from '../components/ChartWrapper';

function MyChart() {
  const sql = 'SELECT category, COUNT(*) as count FROM complaints GROUP BY category';

  return (
    <ChartWrapper sql={sql}>
      {({ data }) => (
        <ChartContainer>
          {/* Your shadcn chart component using data.rows */}
          {data.rows.map(row => (
            <div key={row.category}>{row.category}: {row.count}</div>
          ))}
        </ChartContainer>
      )}
    </ChartWrapper>
  );
}
```

### Custom Loading/Error Components

```tsx
<ChartWrapper
  sql="SELECT * FROM complaints"
  loadingComponent={<CustomSpinner />}
  errorComponent={(error) => <CustomError message={error} />}
>
  {({ data }) => <YourChart data={data} />}
</ChartWrapper>
```

## Data Structure

### Input (SQL Query)
```typescript
const sql = "SELECT agency, COUNT(*) as count FROM complaints";
```

### Output (ChartData)
```typescript
{
  columns: ["agency", "count"],
  rows: [
    { agency: "NYPD", count: 1234 },
    { agency: "DOT", count: 567 }
  ],
  rowCount: 2
}
```

## API Integration

The hook automatically:
- Sends POST request to `http://localhost:5000/query`
- Transforms Flask response format to object-based rows
- Handles loading and error states
- Provides a `refetch()` function for manual refresh

## Flask API Expected Response

```json
{
  "columns": ["col1", "col2"],
  "results": [
    ["value1", "value2"],
    ["value3", "value4"]
  ],
  "row_count": 2
}
```

## Examples

See `web/src/components/ExampleChart.tsx` for working examples of both patterns.
