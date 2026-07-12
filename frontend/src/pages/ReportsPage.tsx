import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Skeleton } from "../components/ui/Skeleton";
import { toast } from "sonner";

export function ReportsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const response = await api.get("/reports");
      setData(response.data.data);
    } catch (error) {
      toast.error("Unable to load reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const totalActivity = useMemo(() => {
    if (!data) return 0;
    return data.fleetUtilization.reduce((sum: number, item: any) => sum + item.count, 0);
  }, [data]);

  const exportCsv = () => {
    const rows = [
      ["Report", "Value"],
      ["Fleet utilization items", data?.fleetUtilization.length ?? 0],
      ["Top drivers", data?.topDrivers.length ?? 0],
      ["Top vehicles", data?.topVehicles.length ?? 0],
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "transitops-reports.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Reports</p>
        <h1 className="text-3xl font-semibold text-slate-100">Operational analytics</h1>
      </div>

      <Card className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Summary</h2>
            <p className="text-sm text-slate-400">Actionable reports from fleet, fuel, and maintenance data.</p>
          </div>
          <Button onClick={exportCsv}>Export CSV</Button>
        </div>

        {loading ? (
          <div className="space-y-3 py-6">
            <Skeleton className="h-16 w-full" />
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-3xl bg-slate-950 p-6">
              <h3 className="text-base font-semibold text-slate-100">Fleet utilization</h3>
              <div className="space-y-3">
                {data?.fleetUtilization.map((item: any) => (
                  <div key={item.status} className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-slate-200">
                      <span>{item.status}</span>
                      <span>{item.count} vehicles</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${item.utilization}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-3xl bg-slate-950 p-6">
              <h3 className="text-base font-semibold text-slate-100">Top vehicles</h3>
              <ul className="space-y-3 text-sm text-slate-400">
                {data?.topVehicles.map((item: any) => (
                  <li key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-3">
                    <div className="font-medium text-slate-100">{item.numberPlate}</div>
                    <div>Mileage: {item.mileage} km</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
