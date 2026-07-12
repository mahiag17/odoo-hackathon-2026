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

const maintenanceSchema = z.object({
  vehicleId: z.string().uuid(),
  serviceDate: z.string(),
  cost: z.number().nonnegative(),
  reason: z.string().min(5),
  garage: z.string().min(2),
  status: z.enum(["SCHEDULED", "IN_PROGRESS", "COMPLETED"]).optional(),
});

type MaintenanceFormValues = z.infer<typeof maintenanceSchema>;

type Maintenance = {
  id: string;
  vehicle: { numberPlate: string };
  serviceDate: string;
  status: string;
  cost: number;
};

export function MaintenancePage() {
  const [records, setRecords] = useState<Maintenance[]>([]);
  const [vehicles, setVehicles] = useState<{ id: string; label: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm<MaintenanceFormValues>({ resolver: zodResolver(maintenanceSchema) });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [maintenanceRes, vehicleRes] = await Promise.all([
        api.get("/maintenance"),
        api.get("/vehicles", { params: { available: true } }),
      ]);
      setRecords(maintenanceRes.data.data.data);
      setVehicles(vehicleRes.data.data.data.map((item: any) => ({ id: item.id, label: item.numberPlate })));
    } catch (error) {
      toast.error("Unable to load maintenance records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onSubmit = async (values: MaintenanceFormValues) => {
    try {
      await api.post("/maintenance", values);
      toast.success("Maintenance request created");
      reset();
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Unable to create maintenance record");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Maintenance</p>
        <h1 className="text-3xl font-semibold text-slate-100">Service planning</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-100">Scheduled services</h2>
            <Button onClick={fetchData}>Refresh</Button>
          </div>
          {loading ? (
            <div className="space-y-3 py-6">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : (
            <div className="space-y-4">
              {records.length === 0 ? (
                <p className="text-sm text-slate-400">No maintenance entries yet.</p>
              ) : (
                records.map((record) => (
                  <div key={record.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-semibold text-slate-100">{record.vehicle.numberPlate}</p>
                        <p className="text-sm text-slate-400">{new Date(record.serviceDate).toLocaleDateString()}</p>
                      </div>
                      <Badge variant={record.status === "COMPLETED" ? "success" : record.status === "IN_PROGRESS" ? "warning" : "default"}>{record.status}</Badge>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2 text-sm text-slate-400">
                      <div>Cost: ${record.cost.toFixed(2)}</div>
                      <div>Reason: {record.reason}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </Card>

        <Card>
          <h2 className="mb-5 text-lg font-semibold text-slate-100">Schedule service</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <label className="block text-sm text-slate-200">
              <span>Vehicle</span>
              <select {...register("vehicleId")} className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
                <option value="">Select a vehicle</option>
                {vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.label}</option>)}
              </select>
            </label>
            <label className="block text-sm text-slate-200">
              <span>Service date</span>
              <Input type="date" {...register("serviceDate")} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Cost</span>
              <Input type="number" step="0.01" {...register("cost", { valueAsNumber: true })} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Garage</span>
              <Input {...register("garage")} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Reason</span>
              <Input {...register("reason")} />
            </label>
            <Button type="submit" className="w-full">Create maintenance</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
