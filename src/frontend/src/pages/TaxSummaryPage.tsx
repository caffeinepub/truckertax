import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Printer,
  TrendingDown,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { StatCard } from "../components/StatCard";
import { useTaxSummary } from "../hooks/useExpenses";
import type { TaxSummary } from "../types";

const IRS_RATE_CENTS_PER_MILE = 72.5;
const IRS_RATE_YEAR = 2026;
const currentYear = new Date().getFullYear();
const AVAILABLE_YEARS = [2026, 2025, 2024, 2023, 2022];

function centsToDisplay(cents: bigint): string {
  return `$${(Number(cents) / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function centsToNumber(cents: bigint): number {
  return Number(cents) / 100;
}

interface DeductionRow {
  key: keyof Pick<
    TaxSummary,
    | "mileageDeductionCents"
    | "fuelExpenseCents"
    | "maintenanceExpenseCents"
    | "mealExpenseCents"
  >;
  label: string;
  description: string;
  note?: string;
}

const DEDUCTION_ROWS: DeductionRow[] = [
  {
    key: "mileageDeductionCents",
    label: "Mileage Deduction",
    description: "Standard IRS mileage rate applied to business miles driven",
    note: `${IRS_RATE_CENTS_PER_MILE}¢/mile (IRS ${IRS_RATE_YEAR} standard rate)`,
  },
  {
    key: "fuelExpenseCents",
    label: "Fuel Expenses",
    description:
      "Diesel and fuel costs — deductible as business operating expense",
  },
  {
    key: "maintenanceExpenseCents",
    label: "Maintenance Expenses",
    description: "Truck repairs, parts, tires, and scheduled maintenance",
  },
  {
    key: "mealExpenseCents",
    label: "Meal Expenses",
    description: "Per diem meals while away from home on business",
  },
];

function TaxSummarySkeleton() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-border bg-card p-6">
        <Skeleton className="h-5 w-48 mb-3" />
        <Skeleton className="h-12 w-64 mb-2" />
        <Skeleton className="h-4 w-80" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(["mileage", "fuel", "maintenance", "meals"] as const).map((k) => (
          <div key={k} className="rounded-lg border border-border bg-card p-5">
            <Skeleton className="h-3 w-24 mb-4" />
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-3 w-40" />
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-border bg-card">
        <div className="p-5 border-b border-border">
          <Skeleton className="h-4 w-40" />
        </div>
        {(["r1", "r2", "r3", "r4"] as const).map((k) => (
          <div
            key={k}
            className="px-5 py-4 border-b border-border last:border-0 flex justify-between items-center"
          >
            <div>
              <Skeleton className="h-4 w-36 mb-1.5" />
              <Skeleton className="h-3 w-56" />
            </div>
            <Skeleton className="h-5 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}

function EmptyState({ year }: { year: number }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="tax-summary-empty"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <TrendingDown size={28} className="text-muted-foreground" />
      </div>
      <h2 className="text-lg font-display font-semibold text-foreground mb-2">
        No tax data for {year}
      </h2>
      <p className="text-sm text-muted-foreground max-w-sm">
        Start logging your mileage, fuel, maintenance, and meal expenses to see
        your estimated deductions here.
      </p>
    </div>
  );
}

function printSummary() {
  window.print();
}

export function TaxSummaryPage() {
  const [selectedYear, setSelectedYear] = useState(currentYear);
  const taxYear = BigInt(selectedYear);
  const { data, isLoading, isError } = useTaxSummary(taxYear);

  const isEmpty =
    data &&
    data.mileageDeductionCents === 0n &&
    data.fuelExpenseCents === 0n &&
    data.maintenanceExpenseCents === 0n &&
    data.mealExpenseCents === 0n;

  // Compute running total for breakdown table
  const runningTotals: bigint[] = [];
  if (data) {
    let running = 0n;
    for (const row of DEDUCTION_ROWS) {
      running += data[row.key];
      runningTotals.push(running);
    }
  }

  return (
    <Layout title="Tax Summary">
      {/* Print-only header */}
      <div className="hidden print:block print:mb-6 print:pb-4 print:border-b print:border-gray-300">
        <h1 className="text-2xl font-bold text-black">
          TruckerTax Pro — Annual Tax Summary
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Tax Year {selectedYear} · Generated{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
        <p className="text-xs text-gray-500 mt-0.5">
          IRS standard mileage rate: {IRS_RATE_CENTS_PER_MILE}¢/mile (
          {IRS_RATE_YEAR})
        </p>
      </div>

      <div className="p-6 space-y-6 print:p-0 print:space-y-4">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl font-display font-semibold text-foreground">
              Annual Tax Summary
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Estimated deductions for IRS filing — tax year {selectedYear}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Year selector */}
            <div data-ocid="tax-year-selector">
              <Select
                value={String(selectedYear)}
                onValueChange={(v) => setSelectedYear(Number(v))}
              >
                <SelectTrigger className="w-28 h-9 font-mono text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {AVAILABLE_YEARS.map((y) => (
                    <SelectItem key={y} value={String(y)} className="font-mono">
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="gap-2 h-9"
              onClick={printSummary}
              data-ocid="tax-export-btn"
            >
              <Printer size={14} />
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* IRS rate disclosure banner */}
        <div className="flex items-start gap-3 rounded-lg border border-primary/25 bg-primary/8 px-4 py-3 print:border-gray-300 print:bg-gray-50">
          <FileText
            size={15}
            className="text-primary shrink-0 mt-0.5 print:text-black"
          />
          <p className="text-xs text-muted-foreground print:text-gray-700">
            <span className="font-semibold text-foreground print:text-black">
              IRS Standard Mileage Rate:
            </span>{" "}
            {IRS_RATE_CENTS_PER_MILE} cents per mile for {IRS_RATE_YEAR}{" "}
            business travel. Mileage deductions use this rate. Fuel expenses are
            deducted separately as actual costs.
          </p>
        </div>

        {/* Error state */}
        {isError && (
          <div
            className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            data-ocid="tax-error-banner"
          >
            <AlertCircle size={16} />
            Failed to load tax data. Please check your connection and try again.
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && <TaxSummarySkeleton />}

        {/* Empty state */}
        {!isLoading && !isError && isEmpty && (
          <EmptyState year={selectedYear} />
        )}

        {/* Data views */}
        {data && !isEmpty && (
          <>
            {/* Total deduction hero */}
            <div
              className="rounded-lg bg-primary/10 border border-primary/25 p-6 print:bg-white print:border-gray-400"
              data-ocid="tax-total-hero"
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2
                  size={17}
                  className="text-primary print:text-black"
                />
                <p className="text-xs font-semibold text-primary uppercase tracking-widest print:text-black">
                  Total Estimated Deduction — {selectedYear}
                </p>
              </div>
              <p className="text-5xl font-display font-bold text-foreground font-mono tabular-nums tracking-tight print:text-black">
                {centsToDisplay(data.totalDeductionCents)}
              </p>
              <p className="text-xs text-muted-foreground mt-2 print:text-gray-600">
                Sum of all eligible deductions based on your logged expense
                data. Consult a licensed tax professional before filing.
              </p>
            </div>

            {/* Stat cards grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-4 print:gap-3">
              <StatCard
                label="Mileage Deduction"
                value={centsToDisplay(data.mileageDeductionCents)}
                subLabel={`${IRS_RATE_CENTS_PER_MILE}¢/mile rate`}
                badgeVariant="green"
              />
              <StatCard
                label="Fuel Expenses"
                value={centsToDisplay(data.fuelExpenseCents)}
                subLabel="Actual fuel costs"
                badgeVariant="green"
              />
              <StatCard
                label="Maintenance"
                value={centsToDisplay(data.maintenanceExpenseCents)}
                subLabel="Repairs & parts"
                badgeVariant="green"
              />
              <StatCard
                label="Meal Expenses"
                value={centsToDisplay(data.mealExpenseCents)}
                subLabel="Business meals"
                badgeVariant="green"
              />
            </div>

            {/* Itemized breakdown table */}
            <div
              className="rounded-lg border border-border bg-card overflow-hidden print:border-gray-300"
              data-ocid="tax-breakdown-table"
            >
              <div className="px-5 py-4 border-b border-border bg-muted/30 print:bg-gray-100 print:border-gray-300">
                <h2 className="text-sm font-semibold text-foreground print:text-black">
                  Itemized Deduction Breakdown
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5 print:text-gray-500">
                  Category-by-category breakdown with running total
                </p>
              </div>

              {/* Table header */}
              <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-2.5 bg-muted/10 border-b border-border print:border-gray-200">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Category
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right w-28">
                  Amount
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right w-32">
                  Running Total
                </span>
              </div>

              {/* Table rows */}
              {DEDUCTION_ROWS.map((row, idx) => {
                const amount = data[row.key];
                const running = runningTotals[idx];
                const isLast = idx === DEDUCTION_ROWS.length - 1;
                return (
                  <div
                    key={row.key}
                    className={`grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-4 items-center transition-colors hover:bg-muted/10 print:hover:bg-transparent ${
                      !isLast
                        ? "border-b border-border print:border-gray-200"
                        : ""
                    }`}
                    data-ocid={`tax-row-${row.key}`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground print:text-black">
                        {row.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 print:text-gray-500">
                        {row.description}
                        {row.note && (
                          <span className="ml-1.5 font-mono text-primary/80 print:text-gray-700">
                            · {row.note}
                          </span>
                        )}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-sm tabular-nums text-right w-28 ${
                        amount > 0n
                          ? "text-foreground font-semibold print:text-black"
                          : "text-muted-foreground"
                      }`}
                    >
                      {centsToDisplay(amount)}
                    </span>
                    <span className="font-mono text-sm tabular-nums text-right w-32 text-muted-foreground print:text-gray-600">
                      {centsToDisplay(running)}
                    </span>
                  </div>
                );
              })}

              {/* Total row */}
              <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-4 border-t-2 border-primary/30 bg-primary/5 print:border-gray-400 print:bg-gray-50">
                <span className="text-sm font-bold text-foreground uppercase tracking-wide print:text-black">
                  Total Deductions
                </span>
                <span className="font-mono text-sm font-bold text-foreground text-right w-28 tabular-nums print:text-black">
                  {centsToDisplay(data.totalDeductionCents)}
                </span>
                <span className="font-mono text-sm font-bold text-primary text-right w-32 tabular-nums print:text-black">
                  {centsToDisplay(data.totalDeductionCents)}
                </span>
              </div>
            </div>

            {/* Per-category effective amounts note */}
            <div className="rounded-lg border border-border bg-card p-5 print:border-gray-300">
              <h3 className="text-sm font-semibold text-foreground mb-3 print:text-black">
                Deduction Contribution
              </h3>
              <div className="space-y-2.5">
                {DEDUCTION_ROWS.map((row) => {
                  const amount = data[row.key];
                  const total = data.totalDeductionCents;
                  const pct =
                    total > 0n
                      ? Math.round(
                          (centsToNumber(amount) / centsToNumber(total)) * 100,
                        )
                      : 0;
                  return (
                    <div
                      key={row.key}
                      className="flex items-center gap-3"
                      data-ocid={`tax-bar-${row.key}`}
                    >
                      <span className="text-xs text-muted-foreground w-36 shrink-0 print:text-gray-600">
                        {row.label}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden print:bg-gray-200">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-500 print:bg-gray-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground w-8 text-right shrink-0 print:text-gray-600">
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Disclaimer */}
            <div
              className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 flex gap-3 print:border-gray-400 print:bg-gray-50"
              data-ocid="tax-disclaimer"
            >
              <AlertCircle
                size={15}
                className="text-amber-400 shrink-0 mt-0.5 print:text-gray-600"
              />
              <p className="text-xs text-muted-foreground leading-relaxed print:text-gray-700">
                <span className="font-semibold text-amber-400 print:text-black">
                  Important Disclaimer:
                </span>{" "}
                These figures are estimates based on your logged expense data
                and are provided for informational purposes only. IRS rules are
                subject to change. Always consult a qualified CPA or licensed
                tax professional before filing your return. TruckerTax Pro is
                not a licensed tax advisor and assumes no liability for filing
                decisions made based on these estimates.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Print-specific styles */}
      <style>{`
        @media print {
          @page {
            margin: 0.75in;
            size: letter portrait;
          }
          body {
            color: black !important;
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .print\\:hidden, nav, aside, header {
            display: none !important;
          }
        }
      `}</style>
    </Layout>
  );
}
