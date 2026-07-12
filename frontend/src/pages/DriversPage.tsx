import { useMemo, useState } from "react";
import { useFetch } from "../hooks/useFetch";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Badge, type BadgeVariant } from "../components/ui/Badge";
import { useEffect, } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "../services/api";
import { Skeleton } from "../components/ui/Skeleton";
import { toast } from "sonner";

type DriverStatus = "AVAILABLE" | "ON_TRIP" | "OFF_DUTY" | "SUSPENDED";

type Driver = {
  id: string;
  fullName: string;
  licenseNumber: string;
  licenseExpiry: string;
  phone: string;
  safetyScore: number;
  assignedVehicleId: string | null;
  status: DriverStatus;
};

const statusColorMap: Record<DriverStatus, BadgeVariant> = {
  AVAILABLE: "success",
  ON_TRIP: "warning",
  OFF_DUTY: "default",
  SUSPENDED: "danger",
};

const driverSchema = z.object({
  fullName: z.string().min(2, { message: "Driver name is required" }),
  licenseNumber: z.string().min(8, { message: "License number is required" }),
  licenseExpiry: z.string().refine((v) => !Number.isNaN(Date.parse(v)), { message: "Enter a valid date" }),
  phone: z.string().min(8, { message: "Phone number is required" }),
  safetyScore: z
    .number()
    .min(0, { message: "Must be >= 0" })
    .max(100, { message: "Must be <= 100" })
    .optional()
    .or(z.string().optional()),
  status: z.enum(["AVAILABLE", "ON_TRIP", "OFF_DUTY", "SUSPENDED"]).optional(),
  assignedVehicleId: z.string().nullable().optional(),
});

type DriverFormValues = z.infer<typeof driverSchema>;

export function DriversPage() {
  const [filter, setFilter] = useState("");
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

  const { register, handleSubmit, reset, formState, setValue } = useForm<DriverFormValues>({ resolver: zodResolver(driverSchema) });

  const fetchDrivers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/drivers");
      setDrivers(res.data.data.data ?? res.data.data ?? []);
    } catch (err: any) {
      setError(err.response?.data?.error?.message || err.message || "Failed to load drivers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const filtered = useMemo(() => {
    if (!filter) return drivers;
    return drivers.filter((d) => [d.fullName, d.licenseNumber, d.phone].some((f) => f?.toLowerCase().includes(filter.toLowerCase())));
  }, [drivers, filter]);

  const openCreate = () => {
    setEditingDriver(null);
    reset();
    setIsModalOpen(true);
  };

  const openEdit = (driver: Driver) => {
    setEditingDriver(driver);
    // populate form
    setValue("fullName", driver.fullName);
    setValue("licenseNumber", driver.licenseNumber);
    setValue("licenseExpiry", new Date(driver.licenseExpiry).toISOString().slice(0, 10));
    setValue("phone", driver.phone);
    setValue("safetyScore", (driver.safetyScore ?? 0) as any);
    setValue("status", driver.status as any);
    setValue("assignedVehicleId", driver.assignedVehicleId ?? undefined as any);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDriver(null);
    reset();
  };

  const onSubmit = async (values: any) => {
  console.log("SUBMITTED");
  console.log(values);

  try {
    const payload = {
      ...values,
      safetyScore: Number(values.safetyScore) || 0,
      assignedVehicleId: values.assignedVehicleId?.trim() || null,
    };

    console.log("PAYLOAD:", payload);

    if (editingDriver) {
      await api.put(`/drivers/${editingDriver.id}`, payload);
      toast.success("Driver updated successfully");
    } else {
      await api.post("/drivers", payload);
      toast.success("Driver created successfully");
    }

    closeModal();
    fetchDrivers();

  } catch (err: any) {
    console.error(err);
    toast.error(
      err.response?.data?.error?.message ||
      err.message ||
      "Unable to save driver"
    );
  }
};

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this driver? This action cannot be undone.")) return;
    try {
      await api.delete(`/drivers/${id}`);
      toast.success("Driver deleted");
      fetchDrivers();
    } catch (err: any) {
      toast.error(err.response?.data?.error?.message || err.message || "Unable to delete driver");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-slate-100">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Fleet Operations</p>
          <h1 className="text-3xl font-bold">Driver Registry</h1>
        </div>
        <div className="flex items-center gap-3">
          <Input placeholder="Search drivers..." value={filter} onChange={(e) => setFilter(e.target.value)} className="max-w-sm" />
          <Button onClick={openCreate}>New Driver</Button>
        </div>
      </div>

      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Driver directory</h2>
            <p className="text-sm text-slate-500">Manage driver assignments, license status, and availability.</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => { navigator.clipboard?.writeText(JSON.stringify(drivers, null, 2)); toast.success("Copied JSON"); }}>Export JSON</Button>
          </div>
        </div>
      </Card>

      <Card>
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        ) : error ? (
          <p className="text-sm text-rose-300">{error}</p>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-800">
            <table className="min-w-full border-collapse bg-slate-950 text-left text-sm text-slate-200">
              <thead className="bg-slate-900">
                <tr>
                  <th className="px-6 py-4 font-medium">Driver</th>
                  <th className="px-6 py-4 font-medium">License</th>
                  <th className="px-6 py-4 font-medium">Phone</th>
                  <th className="px-6 py-4 font-medium">Safety</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((driver) => (
                  <tr key={driver.id} className="border-t border-slate-800 hover:bg-slate-900/50">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-100">{driver.fullName}</div>
                      <div className="text-xs text-slate-500">Assigned vehicle: {driver.assignedVehicleId ?? "None"}</div>
                    </td>
                    <td className="px-6 py-4">{driver.licenseNumber} <div className="text-xs text-slate-500">Expires: {new Date(driver.licenseExpiry).toLocaleDateString()}</div></td>
                    <td className="px-6 py-4">{driver.phone}</td>
                    <td className="px-6 py-4">{(driver.safetyScore ?? 0).toFixed(1)}</td>
                    <td className="px-6 py-4"><Badge variant={statusColorMap[driver.status] ?? "default"}>{driver.status.replace("_", " ")}</Badge></td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button onClick={() => openEdit(driver)}>Edit</Button>
                        <Button onClick={() => handleDelete(driver.id)} className="bg-rose-600 hover:bg-rose-500">Delete</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60" onClick={closeModal} />
          <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 p-6">
            <h3 className="mb-4 text-xl font-semibold text-slate-100">{editingDriver ? "Edit Driver" : "New Driver"}</h3>
            <form
                onSubmit={handleSubmit(
                    onSubmit,
                    (errors) => {
                    console.log("Validation Errors:", errors);
                    }
                )}
                className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-200">
                  <span>Full name</span>
                  <Input {...register("fullName") as any} />
                  {formState.errors.fullName ? <div className="text-xs text-rose-300">{formState.errors.fullName.message}</div> : null}
                </label>
                <label className="block text-sm text-slate-200">
                  <span>Phone</span>
                  <Input {...register("phone") as any} />
                  {formState.errors.phone ? <div className="text-xs text-rose-300">{formState.errors.phone.message}</div> : null}
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block text-sm text-slate-200">
                  <span>License number</span>
                  <Input {...register("licenseNumber") as any} />
                  {formState.errors.licenseNumber ? <div className="text-xs text-rose-300">{formState.errors.licenseNumber.message}</div> : null}
                </label>
                <label className="block text-sm text-slate-200">
                  <span>License expiry</span>
                  <Input type="date" {...register("licenseExpiry") as any} />
                  {formState.errors.licenseExpiry ? <div className="text-xs text-rose-300">{formState.errors.licenseExpiry.message}</div> : null}
                </label>
                <label className="block text-sm text-slate-200">
                  <span>Safety score</span>
                  <Input
                    type="number"
                    step="0.1"
                    {...register("safetyScore", {
                        valueAsNumber: true,
                    })}
                    />
                  {formState.errors.safetyScore ? <div className="text-xs text-rose-300">{(formState.errors.safetyScore as any).message}</div> : null}
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-slate-200">
                  <span>Status</span>
                  <select {...register("status" as any)} className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100">
                    <option value="AVAILABLE">Available</option>
                    <option value="ON_TRIP">On trip</option>
                    <option value="OFF_DUTY">Off duty</option>
                    <option value="SUSPENDED">Suspended</option>
                  </select>
                </label>

                <label className="block text-sm text-slate-200">
                  <span>Assigned vehicle (ID)</span>
                  <Input {...register("assignedVehicleId") as any} />
                  {formState.errors.assignedVehicleId ? <div className="text-xs text-rose-300">{(formState.errors.assignedVehicleId as any).message}</div> : null}
                </label>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Button type="button" onClick={closeModal} className="bg-slate-700">Cancel</Button>
                <Button type="submit" className="w-32">{editingDriver ? "Update" : "Create"}</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
