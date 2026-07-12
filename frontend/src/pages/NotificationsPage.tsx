import { useEffect, useState } from "react";
import { api } from "../services/api";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { toast } from "sonner";

export function NotificationsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await api.get("/notifications");
      setItems(response.data.data);
    } catch (error) {
      toast.error("Unable to load notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id: string) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (error) {
      toast.error("Unable to update notification");
    }
  };

  const markAllRead = async () => {
    try {
      await api.patch("/notifications/read-all");
      fetchNotifications();
    } catch (error) {
      toast.error("Unable to update notifications");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Notifications</p>
        <h1 className="text-3xl font-semibold text-slate-100">Alerts & updates</h1>
      </div>

      <Card>
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Recent notifications</h2>
          </div>
          <Button onClick={markAllRead}>Mark all read</Button>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="space-y-3 py-6">
              <div className="h-14 rounded-2xl bg-slate-800" />
              <div className="h-14 rounded-2xl bg-slate-800" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-sm text-slate-400">No notifications yet.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-800 bg-slate-950 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-100">{item.type}</p>
                    <p className="text-sm text-slate-400">{item.message}</p>
                  </div>
                  <Button onClick={() => markAsRead(item.id)} className="bg-slate-800 hover:bg-slate-700">
                    Mark read
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
