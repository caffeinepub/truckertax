import { Link } from "@tanstack/react-router";
import { AlertCircle, Fuel, Plus, Route, Utensils, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import { Layout } from "../components/Layout";
import { LoadingPage } from "../components/LoadingSpinner";
import { StatCard } from "../components/StatCard";
import { useUserProfile, useYtdSummary } from "../hooks/useExpenses";
import type { YtdSummary } from "../types";

// ─── Formatters ────────────────────────────────────────────────────────────────

function formatDollars(cents: bigint): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(Number(cents) / 100);
}

function formatMiles(miles: bigint): string {
  return new Intl.NumberFormat("en-US").format(Number(miles));
}

// ─── Category bar ──────────────────────────────────────────────────────────────

interface CategoryBarProps {
  label: string;
  value: bigint;
  total: bigint;
  barClass: string;
  icon: ReactNode;
}

function CategoryBar({
  label,
  value,
  total,
  barClass,
  icon,
}: CategoryBarProps) {
  const pct =
    total === 0n
      ? 0
      : Math.min(100, Math.round((Number(value) / Number(total)) * 100));
  return (
    <div className="flex items-center gap-3">
      <span className="text-muted-foreground shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm text-foreground">{label}</span>
          <span className="text-sm font-mono tabular-nums text-foreground">
            {formatDollars(value)}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${barClass}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <span className="text-xs font-mono text-muted-foreground w-9 text-right tabular-nums shrink-0">
        {pct}%
      </span>
    </div>
  );
}

// ─── Empty state ───────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="dashboard-empty-state"
    >
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-5">
        <Route size={28} className="text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        No entries yet
      </h3>
      <p className="text-sm text-muted-foreground max-w-xs mb-6">
        Start logging expenses and mileage. Your YTD totals and deductions will
        appear here automatically.
      </p>
      <Link
        to="/add-expense"
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90"
        data-ocid="empty-add-expense-btn"
      >
        <Plus size={15} />
        Log First Entry
      </Link>
    </div>
  );
}

// ─── Stats section ─────────────────────────────────────────────────────────────

function StatsSection({ ytd }: { ytd: YtdSummary }) {
  const totalExpenseCents =
    ytd.fuelExpenseCents + ytd.maintenanceExpenseCents + ytd.mealExpenseCents;
  const totalDeductions = ytd.mileageDeductionCents + totalExpenseCents;

  return (
    <>
      {/* Top stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          label="Total Mileage"
          value={`${formatMiles(ytd.totalMiles)} mi`}
          badge="YTD"
          badgeVariant="muted"
          subLabel="Calculated from mileage logs"
          icon={<Route size={17} />}
        />
        <StatCard
          label="Mileage Deduction"
          value={formatDollars(ytd.mileageDeductionCents)}
          badge="IRS Rate"
          badgeVariant="green"
          subLabel="Federal standard mileage rate"
          trend="up"
          icon={<Route size={17} />}
        />
        <StatCard
          label="Total Deductions"
          value={formatDollars(totalDeductions)}
          badge="YTD"
          badgeVariant="green"
          subLabel="Mileage + all expense categories"
          trend="up"
          icon={<Plus size={17} />}
        />
      </div>

      {/* Breakdown + individual expense cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Category breakdown */}
        <div
          className="rounded-lg bg-card border border-border p-5 space-y-5"
          data-ocid="expense-breakdown-card"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Expense Breakdown
            </h2>
            <span className="text-xs font-mono text-muted-foreground tabular-nums">
              {formatDollars(totalExpenseCents)} total
            </span>
          </div>
          <div className="space-y-4">
            <CategoryBar
              label="Fuel"
              value={ytd.fuelExpenseCents}
              total={totalExpenseCents}
              barClass="bg-amber-500"
              icon={<Fuel size={16} />}
            />
            <CategoryBar
              label="Maintenance"
              value={ytd.maintenanceExpenseCents}
              total={totalExpenseCents}
              barClass="bg-primary"
              icon={<Wrench size={16} />}
            />
            <CategoryBar
              label="Meals"
              value={ytd.mealExpenseCents}
              total={totalExpenseCents}
              barClass="bg-destructive"
              icon={<Utensils size={16} />}
            />
          </div>
        </div>

        {/* Per-category stat cards */}
        <div className="flex flex-col gap-3">
          <StatCard
            label="Fuel Expenses"
            value={formatDollars(ytd.fuelExpenseCents)}
            icon={<Fuel size={16} />}
            badge="Fuel"
            badgeVariant="amber"
          />
          <StatCard
            label="Maintenance Expenses"
            value={formatDollars(ytd.maintenanceExpenseCents)}
            icon={<Wrench size={16} />}
            badge="Maint."
            badgeVariant="muted"
          />
          <StatCard
            label="Meal Expenses"
            value={formatDollars(ytd.mealExpenseCents)}
            icon={<Utensils size={16} />}
            badge="Meals"
            badgeVariant="destructive"
          />
        </div>
      </div>

      {/* Quick actions bar */}
      <div
        className="rounded-lg bg-muted/20 border border-border p-4 flex flex-wrap items-center gap-3"
        data-ocid="quick-actions-bar"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground shrink-0">
          Quick actions
        </span>
        {[
          {
            label: "Log Fuel",
            icon: <Fuel size={14} className="text-amber-400" />,
          },
          {
            label: "Log Mileage",
            icon: <Route size={14} className="text-primary" />,
          },
          {
            label: "Log Maintenance",
            icon: <Wrench size={14} className="text-muted-foreground" />,
          },
          {
            label: "Log Meal",
            icon: <Utensils size={14} className="text-destructive" />,
          },
        ].map(({ label, icon }) => (
          <Link
            key={label}
            to="/add-expense"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-card border border-border text-sm text-foreground hover:border-primary/50 transition-smooth"
            data-ocid={`quick-${label.toLowerCase().replace(/\s+/g, "-")}-btn`}
          >
            {icon}
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export function DashboardPage() {
  const { data: profile, isLoading: profileLoading } = useUserProfile();
  const taxYear = profile?.taxYear ?? BigInt(new Date().getFullYear());
  const { data: ytd, isLoading: ytdLoading, isError } = useYtdSummary(taxYear);

  if (profileLoading || ytdLoading) return <LoadingPage />;

  const driverName = profile?.name ?? "Driver";
  const displayYear = Number(taxYear);

  const hasData =
    ytd &&
    (ytd.totalMiles > 0n ||
      ytd.fuelExpenseCents > 0n ||
      ytd.maintenanceExpenseCents > 0n ||
      ytd.mealExpenseCents > 0n);

  return (
    <Layout title="Dashboard">
      <div className="px-5 py-6 max-w-5xl mx-auto space-y-6">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">
              Tax Year {displayYear}
            </p>
            <h1 className="text-2xl font-display font-semibold text-foreground">
              Welcome back, {driverName}
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Jan 1 – Dec 31, {displayYear} · YTD Summary
            </p>
          </div>
          <Link
            to="/add-expense"
            className="shrink-0 self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90 shadow-sm"
            data-ocid="add-expense-btn"
          >
            <Plus size={15} />
            Add Expense
          </Link>
        </div>

        {/* Error banner */}
        {isError && (
          <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            <AlertCircle size={16} />
            Failed to load summary data. Please refresh and try again.
          </div>
        )}

        {/* Content */}
        {!hasData ? <EmptyState /> : <StatsSection ytd={ytd} />}
      </div>
    </Layout>
  );
}
