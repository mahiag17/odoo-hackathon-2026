import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { toast } from "sonner";

export function SettingsPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get("/settings/users");
      setUsers(response.data.data);
    } catch (error) {
      toast.error("Unable to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const changeUserState = async (userId: string, role: string, isActive: boolean) => {
    try {
      await api.put("/settings/users/role", { userId, role, isActive });
      toast.success("User updated");
      fetchUsers();
    } catch (error: any) {
      toast.error(error.response?.data?.error?.message || "Unable to update user");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Settings</p>
        <h1 className="text-3xl font-semibold text-slate-100">User management</h1>
      </div>

      <Card>
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Manage roles & access</h2>
          </div>
          <Button onClick={fetchUsers}>Refresh</Button>
        </div>

        {loading ? (
          <div className="space-y-3 py-6">
            <div className="h-14 rounded-2xl bg-slate-800" />
            <div className="h-14 rounded-2xl bg-slate-800" />
          </div>
        ) : (
          <div className="space-y-4">
            {users.length === 0 ? (
              <p className="text-sm text-slate-400">No user accounts found.</p>
            ) : (
              users.map((user) => (
                <div key={user.id} className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-950 p-5 sm:grid-cols-[1fr_180px_120px]">
                  <div>
                    <p className="font-semibold text-slate-100">{user.firstName} {user.lastName}</p>
                    <p className="text-sm text-slate-400">{user.email}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400">Role</p>
                    <Input value={user.role} readOnly />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-slate-400">Status</p>
                    <Button onClick={() => changeUserState(user.id, user.role, !user.isActive)} className="w-full">
                      {user.isActive ? "Deactivate" : "Activate"}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
