import { type ReactNode } from "react";

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Card({ title, children, className = "" }: CardProps) {
  return (
    <div className={`rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl ${className}`}>
      {title ? <h2 className="mb-4 text-lg font-semibold text-slate-100">{title}</h2> : null}
      {children}
    </div>
  );
}
