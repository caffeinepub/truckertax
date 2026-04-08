import type { ExpenseCategory } from "../types";

const CATEGORY_CONFIG: Record<
  ExpenseCategory,
  { label: string; className: string }
> = {
  fuel: {
    label: "Fuel",
    className: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  },
  maintenance: {
    label: "Maintenance",
    className: "bg-primary/15 text-primary border border-primary/30",
  },
  meals: {
    label: "Meals",
    className: "bg-chart-2/15 text-chart-2 border border-chart-2/30",
  },
  mileage: {
    label: "Mileage",
    className: "bg-secondary/30 text-foreground border border-secondary/40",
  },
};

interface CategoryBadgeProps {
  category: ExpenseCategory;
  className?: string;
}

export function CategoryBadge({
  category,
  className = "",
}: CategoryBadgeProps) {
  const config = CATEGORY_CONFIG[category];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium font-mono tracking-wide ${config.className} ${className}`}
    >
      {config.label}
    </span>
  );
}
