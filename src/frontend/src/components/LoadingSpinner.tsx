import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: number;
  className?: string;
  label?: string;
}

export function LoadingSpinner({
  size = 24,
  className = "",
  label = "Loading...",
}: LoadingSpinnerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-2 text-muted-foreground ${className}`}
      aria-label={label}
    >
      <Loader2
        size={size}
        className="animate-spin text-primary"
        aria-hidden="true"
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function LoadingPage() {
  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <LoadingSpinner size={32} label="Loading data..." />
    </div>
  );
}
