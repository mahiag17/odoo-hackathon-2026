
import { useMemo } from "react";
import { useFetch } from "../hooks/useFetch";
import { Card } from "../components/ui/Card";
import { Skeleton } from "../components/ui/Skeleton";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis
} from "recharts";

type DashboardResponse = {
  data: {
    metrics: {
      totalVehicles: number;
      availableVehicles: number;
      driversAvailable: number;
      activeTrips: number;
      pendingTrips: number;
      fuelCost: number;
      fleetUtilization: number;
    };
    recentTrips: Array<{ id: string; name?: string; status: string; createdAt: string }>;
    statusChart: Array<{ status: string; count: number }>;
    monthlyExpenses: Array<{ month: string; total: number }>;
  };
};
const COLORS = [
  "#22c55e",
  "#38bdf8",
  "#f97316",
  "#ef4444"
];
export function DashboardPage() {
  const { data, loading, error } = useFetch<DashboardResponse>("/dashboard");
  const metrics = data?.data.metrics;
  const recentTrips = data?.data.recentTrips ?? [];
  const statusChart = data?.data.statusChart ?? [];
const monthlyExpenses = [
  { month: "Jan", total: 12000 },
  { month: "Feb", total: 18000 },
  { month: "Mar", total: 15000 },
  { month: "Apr", total: 22000 },
];

  const summaryCards = useMemo(
    () => [
      { label: "Total Vehicles", value: metrics?.totalVehicles ?? 0 },
      { label: "Available Vehicles", value: metrics?.availableVehicles ?? 0 },
      { label: "Drivers Available", value: metrics?.driversAvailable ?? 0 },
    ],
    [metrics]
  );
  

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-slate-100">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">TransitOps</p>
          <h1 className="text-3xl font-bold">Operations Dashboard</h1>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {summaryCards.map((card) => (
          <Card key={card.label}>
            <div className="text-sm text-slate-400">{card.label}</div>
            <div className="mt-4 text-3xl font-semibold">
              {loading ? <Skeleton className="h-10 w-24" /> : card.value}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Recent Trips">
          {loading ? (
            <div className="space-y-3">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : error ? (
            <p className="text-sm text-rose-300">{error}</p>
          ) : (
            <div className="space-y-3">
              {recentTrips.length === 0 ? (
                <p className="text-sm text-slate-400">No recent trips available.</p>
              ) : (
                <>
                  {recentTrips.map((trip) => (
                    <div key={trip.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
                      <div className="font-semibold text-slate-100">{trip.name ?? trip.id}</div>
                      <div className="text-sm text-slate-500">{new Date(trip.createdAt).toLocaleDateString()}</div>
                      <div className="text-xs uppercase tracking-[0.15em] text-slate-500">{trip.status}</div>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </Card>

        <Card title="Fleet Status">

  <ResponsiveContainer width="100%" height={300}>
    <PieChart>

      <Pie
        data={statusChart}
        dataKey="count"
        nameKey="status"
        cx="50%"
        cy="50%"
        outerRadius={100}
        label
      >
        {statusChart.map((entry, index) => (
  <Cell 
    key={index}
    fill={COLORS[index % COLORS.length]}
  />
))}
      </Pie>

      <Tooltip />

    </PieChart>
  </ResponsiveContainer>

</Card>
      </div>

        <div className="mt-6">
            <Card title="Monthly Expenses">

<ResponsiveContainer width="100%" height={300}>

<BarChart data={monthlyExpenses}>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Bar 
  dataKey="total"
  fill="#38bdf8"
  radius={[8, 8, 0, 0]}
/>

</BarChart>

</ResponsiveContainer>

</Card>
        </div>
    </div>
  );
}
