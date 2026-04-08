import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string;
  subLabel?: string;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
  badge?: string;
  badgeVariant?: "amber" | "green" | "destructive" | "muted";
  icon?: ReactNode;
  className?: string;
}

const badgeClasses: Record<
  NonNullable<StatCardProps["badgeVariant"]>,
  string
> = {
  amber: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  green: "bg-primary/15 text-primary border border-primary/30",
  destructive:
    "bg-destructive/15 text-destructive border border-destructive/30",
  muted: "bg-muted/50 text-muted-foreground border border-border",
};

const trendIcons = {
  up: <TrendingUp size={14} className="text-primary" />,
  down: <TrendingDown size={14} className="text-destructive" />,
  neutral: <Minus size={14} className="text-muted-foreground" />,
};

export function StatCard({
  label,
  value,
  subLabel,
  trend,
  trendLabel,
  badge,
  badgeVariant = "muted",
  icon,
  className = "",
}: StatCardProps) {
  return (
    <div
      className={`relative rounded-lg bg-card border border-border p-5 transition-smooth hover:border-border/80 ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase text-xs">
          {label}
        </p>
        <div className="flex items-center gap-2">
          {badge && (
            <span
              className={`text-xs font-mono px-2 py-0.5 rounded-full ${badgeClasses[badgeVariant]}`}
            >
              {badge}
            </span>
          )}
          {icon && <span className="text-muted-foreground">{icon}</span>}
        </div>
      </div>

      <p className="text-3xl font-display font-semibold text-foreground font-mono tracking-tight">
        {value}
      </p>

      {(subLabel || (trend && trendLabel)) && (
        <div className="mt-2 flex items-center gap-1.5">
          {trend && trendIcons[trend]}
          <p className="text-xs text-muted-foreground">
            {subLabel ?? trendLabel}
          </p>
        </div>
      )}
    </div>
  );
}
