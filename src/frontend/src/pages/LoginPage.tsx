import { Button } from "@/components/ui/button";
import { Navigate } from "@tanstack/react-router";
import { Shield, Truck } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  "Track mileage, fuel, maintenance & meals",
  "IRS-standard deduction calculations",
  "Year-to-date summaries at a glance",
  "Secure — your data, your keys",
];

export function LoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 border border-primary/30 mb-4">
            <Truck size={28} className="text-primary" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">
            TruckerTax Pro
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            Professional tax management for owner-operators
          </p>
        </div>

        {/* Features */}
        <div className="rounded-lg bg-card border border-border p-5 space-y-3">
          {FEATURES.map((f) => (
            <div key={f} className="flex items-start gap-2.5">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <p className="text-sm text-muted-foreground">{f}</p>
            </div>
          ))}
        </div>

        {/* Sign in */}
        <div className="space-y-3">
          <Button
            className="w-full gap-2 h-11"
            onClick={() => login()}
            disabled={isLoading}
            data-ocid="login-btn"
          >
            <Shield size={16} />
            {isLoading ? "Connecting…" : "Sign In with Internet Identity"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            No account needed. Secure, private, self-sovereign.
          </p>
        </div>

        <p className="text-center text-xs text-muted-foreground/50">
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
    </div>
  );
}
