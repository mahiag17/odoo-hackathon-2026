import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Bell, LayoutDashboard, Truck, Users, Settings, ClipboardList, Home, LogIn, LogOut } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { toast } from "sonner";

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  isActive: boolean;
}

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Drivers", path: "/drivers", icon: Users },
  { name: "Vehicles", path: "/vehicles", icon: Truck },
  { name: "Trips", path: "/trips", icon: ClipboardList },
  { name: "Maintenance", path: "/maintenance", icon: Home },
  { name: "Fuel & Expenses", path: "/fuel", icon: Truck },
  { name: "Reports", path: "/reports", icon: Home },
  { name: "Settings", path: "/settings", icon: Settings },
];

export function AppLayout() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [notifications, setNotifications] = useState<number>(0);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setUser(res.data.data))
      .catch(() => navigate("/login"));
  }, [navigate]);

  useEffect(() => {
    api
      .get("/notifications")
      .then((res) => setNotifications(res.data.data.filter((item: any) => !item.isRead).length))
      .catch(() => null);
  }, []);

  const initials = useMemo(() => {
    if (!user) return "TO";
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }, [user]);

  const handleLogout = async () => {
    localStorage.removeItem("transitops_token");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-slate-800 bg-slate-900 p-6">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-xl font-bold text-slate-100">TO</div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">TransitOps</p>
              <h1 className="text-xl font-semibold text-slate-100">Smart Transport</h1>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-950 p-4">
            <div className="mb-3 flex items-center justify-between text-slate-400">
              <span>Notifications</span>
              <span className="rounded-full bg-emerald-600 px-2 py-1 text-xs font-semibold text-slate-900">{notifications}</span>
            </div>
            <p className="text-sm text-slate-400">Stay on top of dispatch alerts and maintenance schedules.</p>
          </div>
        </aside>

        <main className="p-6">
          <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Welcome back</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-100">{user ? `${user.firstName} ${user.lastName}` : "Loading..."}</h2>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-lg text-slate-100">{initials}</div>
            </div>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  );
}
