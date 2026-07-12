import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Skeleton } from "../components/ui/Skeleton";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";

const tripSchema = z.object({
  pickupLocation: z.string().min(2),
  destination: z.string().min(2),
  cargoWeightKg: z.number().positive(),
  assignedDriverId: z.string().uuid(),
  assignedVehicleId: z.string().uuid(),
  distanceKm: z.number().positive().optional(),
});

type TripFormValues = z.infer<typeof tripSchema>;

type Trip = {
  id: string;
  reference: string;
  pickupLocation: string;
  destination: string;
  cargoWeightKg: number;
  status: string;
  assignedDriver: { fullName: string };
  assignedVehicle: { numberPlate: string };
};

type Option = { id: string; label: string };

export function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [vehicles, setVehicles] = useState<Option[]>([]);
  const [drivers, setDrivers] = useState<Option[]>([]);
  const { register, handleSubmit, reset, formState } = useForm<TripFormValues>({ resolver: zodResolver(tripSchema) });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [tripRes, vehicleRes, driverRes] = await Promise.all([
        api.get("/trips"),
        api.get("/vehicles", { params: { available: true } }),
        api.get("/drivers", { params: { status: "AVAILABLE" } }),
      ]);
      setTrips(tripRes.data.data.data);
      setVehicles(vehicleRes.data.data.data.map((item: any) => ({ id: item.id, label: item.numberPlate })));
      setDrivers(driverRes.data.data.data.map((item: any) => ({ id: item.id, label: item.fullName })));
    } catch (error) {
      toast.error("Unable to load trips");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onSubmit = async (values: TripFormValues) => {
    try {
      await api.post("/trips", values);
      toast.success("Trip created");
      reset();
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Unable to create trip");
    }
  };

  const handleAction = async (tripId: string, status: string) => {
    try {
      await api.patch(`/trips/${tripId}/status`, { status });
      toast.success(`Trip ${status.toLowerCase()} successfully`);
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Unable to update trip");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Trips</p>
          <h1 className="text-3xl font-semibold text-slate-100">Dispatch workflow</h1>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-100">Active / pending trips</h2>
            <Button onClick={() => fetchData()}>Refresh</Button>
          </div>
          {loading ? (
            <div className="space-y-3 py-6">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : (
            <div className="space-y-4">
              {trips.length === 0 ? (
                <p className="text-sm text-slate-400">No trips available yet.</p>
              ) : (
                trips.map((trip) => (
                  <div key={trip.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-base font-semibold text-slate-100">{trip.reference}</p>
                        <p className="text-sm text-slate-400">{trip.pickupLocation} → {trip.destination}</p>
                      </div>
                      <Badge variant={trip.status === "COMPLETED" ? "success" : trip.status === "ACTIVE" ? "warning" : "default"}>{trip.status}</Badge>
                    </div>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="text-sm text-slate-400">Driver: {trip.assignedDriver.fullName}</div>
                      <div className="text-sm text-slate-400">Vehicle: {trip.assignedVehicle.numberPlate}</div>
                      <div className="text-sm text-slate-400">Cargo: {trip.cargoWeightKg} kg</div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {trip.status === "PENDING" && (
                        <Button onClick={() => handleAction(trip.id, "ACTIVE")}>Activate</Button>
                      )}
                      {trip.status === "ACTIVE" && (
                        <Button onClick={() => handleAction(trip.id, "COMPLETED")}>Complete</Button>
                      )}
                      {trip.status !== "COMPLETED" && (
                        <Button onClick={() => handleAction(trip.id, "CANCELLED")} className="bg-rose-600 hover:bg-rose-500">Cancel</Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </Card>

        <Card>
          <h2 className="mb-5 text-lg font-semibold text-slate-100">Create dispatch</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <label className="block text-sm text-slate-200">
              <span>Pickup location</span>
              <Input type="text" {...register("pickupLocation")} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Destination</span>
              <Input type="text" {...register("destination")} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Cargo weight (kg)</span>
              <Input type="number" {...register("cargoWeightKg", { valueAsNumber: true })} />
            </label>
            <label className="block text-sm text-slate-200">
              <span>Driver</span>
              <select {...register("assignedDriverId")} className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
                <option value="">Select a driver</option>
                {drivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.label}</option>)}
              </select>
            </label>
            <label className="block text-sm text-slate-200">
              <span>Vehicle</span>
              <select {...register("assignedVehicleId")} className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20">
                <option value="">Select a vehicle</option>
                {vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.label}</option>)}
              </select>
            </label>
            <label className="block text-sm text-slate-200">
              <span>Distance (km)</span>
              <Input type="number" {...register("distanceKm", { valueAsNumber: true })} />
            </label>
            <Button type="submit" className="w-full">Create trip</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
