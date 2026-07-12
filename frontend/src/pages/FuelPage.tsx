import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "../services/api";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Skeleton } from "../components/ui/Skeleton";
import { toast } from "sonner";

const fuelSchema = z.object({
  vehicleId: z.string().uuid(),
  date: z.string(),
  litres: z.number().positive(),
  pricePerLitre: z.number().positive(),
  mileage: z.number().nonnegative(),
  fuelEfficiency: z.number().positive().optional(),
});

type FuelFormValues = z.infer<typeof fuelSchema>;

type FuelLog = {
  id: string;
  vehicle: { numberPlate: string };
  date: string;
  litres: number;
  expense: number;
  fuelEfficiency?: number;
};

export function FuelPage() {
  const [logs, setLogs] = useState<FuelLog[]>([]);
  const [vehicles, setVehicles] = useState<{ id: string; label: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm<FuelFormValues>({ resolver: zodResolver(fuelSchema) });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [logsRes, vehiclesRes] = await Promise.all([
        api.get("/fuel"),
        api.get("/vehicles", { params: { available: true } }),
      ]);
      setLogs(logsRes.data.data.data);
      setVehicles(vehiclesRes.data.data.data.map((item: any) => ({ id: item.id, label: item.numberPlate })));
    } catch (error) {
      toast.error("Unable to load fuel records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onSubmit = async (values: FuelFormValues) => {
    try {
      await api.post("/fuel", values);
      toast.success("Fuel log created");
      reset();
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Unable to create fuel log");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Fuel & expenses</p>
        <h1 className="text-3xl font-semibold text-slate-100">Fuel tracking</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Fuel history</h2>
            <Button onClick={fetchData}>Refresh</Button>
          </div>
          {loading ? (
            <div className="space-y-3 py-6">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
          ) : (
            <div className="space-y-4">
              {logs.length === 0 ? (
                <p className="text-sm text-slate-400">No fuel logs yet.</p>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-100">{log.vehicle.numberPlate}</p>
                        <p className="text-sm text-slate-400">{new Date(log.date).toLocaleDateString()}</p>
                      </div>
                      <Badge variant="default">{log.litres} L</Badge>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 text-sm text-slate-400">
                      <div>Expense: ${log.expense.toFixed(2)}</div>
                      <div>Efficiency: {log.fuelEfficiency?.toFixed(1) ?? "—"} km/L</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </Card>

        <Card>
          <h2 className="mb-5 text-lg font-semibold text-slate-100">Add fuel log</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <label className="block text-sm text-slate-200">
              <span>Vehicle</span>
              <select {...register("vehicleId")} className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
                <option value="">Select a vehicle</option>
                {vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.label}</option>)}
              </select>
            </label>
            <label className="block text-sm text-slate-200">
              <span>Date</span>
              <Input type="date" {...register("date")} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Litres</span>
              <Input type="number" step="0.1" {...register("litres", { valueAsNumber: true })} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Price per litre</span>
              <Input type="number" step="0.01" {...register("pricePerLitre", { valueAsNumber: true })} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Mileage</span>
              <Input type="number" {...register("mileage", { valueAsNumber: true })} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Fuel efficiency (optional)</span>
              <Input type="number" step="0.1" {...register("fuelEfficiency", { valueAsNumber: true })} />
            </label>
            <Button type="submit" className="w-full">Create fuel log</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
