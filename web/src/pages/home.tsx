import { 
  ExampleChartWithHook, 
  ExampleChartWithWrapper,
  ComplaintsPieChart,
  BoroughPieChart,
  StatusPieChart,
  ComplaintsTimelineChart,
  MonthlyTrendsChart,
  HourlyActivityChart
} from '../components';
import { TrendingUp, BarChart3, PieChart as PieChartIcon, Activity } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center animate-fade-in">
          <div className="inline-block mb-4 px-4 py-1 bg-primary/10 rounded-full">
            <span className="text-sm font-semibold text-primary">NYC 311 Analytics Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Service Request Analytics
          </h1>
          <p className="text-muted-foreground text-lg">
            Comprehensive analysis of NYC 311 service requests
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Active Charts</p>
                <p className="text-3xl font-bold mt-1">8</p>
              </div>
              <BarChart3 className="w-12 h-12 opacity-80" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Data Views</p>
                <p className="text-3xl font-bold mt-1">6</p>
              </div>
              <PieChartIcon className="w-12 h-12 opacity-80" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-pink-500 to-pink-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-pink-100 text-sm font-medium">Trends</p>
                <p className="text-3xl font-bold mt-1">3</p>
              </div>
              <TrendingUp className="w-12 h-12 opacity-80" />
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 text-sm font-medium">Live Data</p>
                <p className="text-3xl font-bold mt-1">
                  <Activity className="w-8 h-8 inline animate-pulse" />
                </p>
              </div>
              <div className="w-3 h-3 bg-emerald-200 rounded-full animate-pulse" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Timeline Analysis
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ComplaintsTimelineChart />
              <MonthlyTrendsChart />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <PieChartIcon className="w-6 h-6 text-primary" />
              Distribution Analysis
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ComplaintsPieChart />
              <BoroughPieChart />
              <StatusPieChart />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-primary" />
              Category Analysis
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ExampleChartWithHook />
              <ExampleChartWithWrapper />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Activity className="w-6 h-6 text-primary" />
              Activity Patterns
            </h2>
            <div className="grid grid-cols-1 gap-6">
              <HourlyActivityChart />
            </div>
          </section>
        </div>

        <footer className="mt-12 text-center text-sm text-muted-foreground pb-8">
          <p>Data sourced from NYC Open Data • Updated in real-time</p>
        </footer>
      </div>
    </div>
  );
}

export default Home;
