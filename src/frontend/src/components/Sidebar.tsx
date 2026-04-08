import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  FileText,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Receipt,
  Truck,
  X,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Expenses", path: "/expenses", icon: Receipt },
  { label: "Add Expense", path: "/add-expense", icon: PlusCircle },
  { label: "Tax Summary", path: "/tax-summary", icon: FileText },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  const { logout } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <aside className="flex h-full flex-col bg-sidebar border-r border-sidebar-border">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/20 border border-primary/30">
            <Truck size={16} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-display font-semibold text-sidebar-foreground leading-tight">
              TruckerTax
            </p>
            <p className="text-xs text-muted-foreground">Pro</p>
          </div>
        </div>
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-7 w-7 text-muted-foreground lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 px-3 py-4 space-y-0.5"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => {
          const isActive =
            path === "/" ? currentPath === "/" : currentPath.startsWith(path);
          return (
            <Link
              key={path}
              to={path}
              onClick={onClose}
              data-ocid={`nav-${label.toLowerCase().replace(" ", "-")}`}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-smooth group ${
                isActive
                  ? "bg-sidebar-primary/20 text-sidebar-primary font-medium border border-sidebar-primary/20"
                  : "text-sidebar-foreground hover:bg-muted/30 hover:text-foreground"
              }`}
            >
              <Icon
                size={16}
                className={
                  isActive
                    ? "text-sidebar-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                }
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-3 py-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 text-sm"
          onClick={() => logout()}
          data-ocid="logout-btn"
        >
          <LogOut size={15} />
          Sign Out
        </Button>
        <p className="mt-3 px-1 text-[11px] text-muted-foreground/60 leading-relaxed">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-muted-foreground"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
