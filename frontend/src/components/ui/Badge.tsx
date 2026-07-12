export type BadgeVariant = "default" | "success" | "warning" | "danger";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-slate-700 text-slate-100",
  success: "bg-emerald-600 text-emerald-100",
  warning: "bg-amber-600 text-amber-100",
  danger: "bg-rose-600 text-rose-100",
};

export function Badge({ children, variant = "default" }: BadgeProps) {
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${variantClasses[variant]}`}>{children}</span>;
}
