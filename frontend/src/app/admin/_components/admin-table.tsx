import { Search } from "lucide-react";
import { ReactNode } from "react";

export function AdminPanel({
  title,
  sub,
  action,
  children,
}: {
  title: string;
  sub?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-black md:text-4xl">{title}</h1>
          {sub ? <p className="text-sm text-muted">{sub}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function AdminToolbar({
  placeholder = "Search…",
  filters,
}: {
  placeholder?: string;
  filters?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-border bg-surface p-3">
      <div className="relative min-w-0 flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          placeholder={placeholder}
          className="h-10 w-full rounded-2xl border border-border bg-surface-muted pl-9 pr-3 text-sm outline-none focus:border-foreground"
        />
      </div>
      {filters}
    </div>
  );
}

export function AdminTable({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface">
      <table className="w-full text-sm">{children}</table>
    </div>
  );
}
