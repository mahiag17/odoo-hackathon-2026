import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Skeleton } from "../components/ui/Skeleton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const vehicleSchema = z.object({
  numberPlate: z.string().min(1),
  type: z.enum(["BUS", "TRUCK", "VAN", "SEDAN", "OTHER"]),
  capacityKg: z.number().positive(),
  mileage: z.number().nonnegative(),
  purchaseDate: z.string(),
  insuranceExpiry: z.string(),
  fitnessExpiry: z.string(),
});

type VehicleFormValues = z.infer<typeof vehicleSchema>;

type Vehicle = {
  id: string;
  numberPlate: string;
  type: string;
  capacityKg: number;
  mileage: number;
  status: string;
  isAvailable: boolean;
};

export function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState(1);
  const { register, handleSubmit, reset, formState } = useForm<VehicleFormValues>({ resolver: zodResolver(vehicleSchema) });

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const params: any = { page: activePage, limit: 20 };
      if (search) params.search = search;
      const response = await api.get("/vehicles", { params });
      setVehicles(response.data.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [search, activePage]);

  const onSubmit = async (values: VehicleFormValues) => {
    try {
      await api.post("/vehicles", values);
      toast.success("Vehicle created");
      reset();
      fetchVehicles();
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Unable to create vehicle");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Vehicles</p>
          <h1 className="text-3xl font-semibold text-slate-100">Fleet inventory</h1>
        </div>
        <Input
          placeholder="Search vehicles"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <Card>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Vehicle list</h2>
            {loading ? (
              <div className="space-y-3 py-6">
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
              </div>
            ) : (
              <div className="space-y-3">
                {vehicles.length === 0 ? (
                  <p className="text-sm text-slate-400">No vehicles found.</p>
                ) : (
                  vehicles.map((vehicle) => (
                    <div key={vehicle.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4">
                      <div>
                        <p className="font-semibold text-slate-100">{vehicle.numberPlate}</p>
                        <p className="text-sm text-slate-400">{vehicle.type} • {vehicle.capacityKg} kg</p>
                      </div>
                      <Badge variant={vehicle.isAvailable ? "success" : "warning"}>{vehicle.status}</Badge>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="rounded-3xl bg-slate-950 p-6 shadow-inner">
            <h2 className="mb-4 text-lg font-semibold text-slate-100">Add vehicle</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <label className="block text-sm text-slate-200">
                <span>Number plate</span>
                <Input {...register("numberPlate")} />
                {formState.errors.numberPlate ? <span className="text-sm text-rose-300">{formState.errors.numberPlate.message}</span> : null}
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-200">
                  <span>Type</span>
                  <select {...register("type")} className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
                    <option value="BUS">BUS</option>
                    <option value="TRUCK">TRUCK</option>
                    <option value="VAN">VAN</option>
                    <option value="SEDAN">SEDAN</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </label>
                <label className="block text-sm text-slate-200">
                  <span>Capacity (kg)</span>
                  <Input type="number" {...register("capacityKg", { valueAsNumber: true })} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-200">
                  <span>Mileage</span>
                  <Input type="number" {...register("mileage", { valueAsNumber: true })} />
                </label>
                <label className="block text-sm text-slate-200">
                  <span>Purchase date</span>
                  <Input type="date" {...register("purchaseDate")} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-200">
                  <span>Insurance expiry</span>
                  <Input type="date" {...register("insuranceExpiry")} />
                </label>
                <label className="block text-sm text-slate-200">
                  <span>Fitness expiry</span>
                  <Input type="date" {...register("fitnessExpiry")} />
                </label>
              </div>

              <Button type="submit" className="w-full">
                Create vehicle
              </Button>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}
