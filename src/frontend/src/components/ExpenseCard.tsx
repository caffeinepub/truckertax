import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Trash2 } from "lucide-react";
import type { ExpenseCategory } from "../types";
import { CategoryBadge } from "./CategoryBadge";

interface ExpenseCardProps {
  id: bigint;
  category: ExpenseCategory;
  date: bigint;
  primaryLabel: string;
  secondaryLabel?: string;
  amount: string;
  onDelete?: (id: bigint) => void;
  className?: string;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function ExpenseCard({
  id,
  category,
  date,
  primaryLabel,
  secondaryLabel,
  amount,
  onDelete,
  className = "",
}: ExpenseCardProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg bg-card border border-border px-4 py-3.5 transition-smooth hover:bg-muted/20 ${className}`}
      data-ocid="expense-card-row"
    >
      <div className="flex items-center gap-3 min-w-0">
        <CategoryBadge category={category} />
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {primaryLabel}
          </p>
          <div className="flex items-center gap-3 mt-0.5">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar size={11} />
              {formatDate(date)}
            </span>
            {secondaryLabel && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground truncate">
                <MapPin size={11} />
                {secondaryLabel}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0 ml-4">
        <span className="text-sm font-mono font-semibold text-foreground tabular-nums">
          {amount}
        </span>
        {onDelete && (
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => onDelete(id)}
            aria-label="Delete entry"
            data-ocid="expense-delete-btn"
          >
            <Trash2 size={13} />
          </Button>
        )}
      </div>
    </div>
  );
}
