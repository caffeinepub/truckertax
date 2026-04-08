import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports } from "./index-Dx4BBe-D.js";
import { c as cn, B as Button } from "./button-BNWZSQpl.js";
import { S as Select, n as SelectTrigger, o as SelectValue, p as SelectContent, q as SelectItem } from "./select-BMVVteGc.js";
import { r as useTaxSummary, L as Layout, F as FileText, C as CircleAlert } from "./useExpenses-CNnGv_Wy.js";
import { S as StatCard, T as TrendingDown } from "./StatCard-BuYL4p7B.js";
import { C as CircleCheck } from "./circle-check-DmH9Hudc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
];
const Printer = createLucideIcon("printer", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
const IRS_RATE_CENTS_PER_MILE = 72.5;
const IRS_RATE_YEAR = 2026;
const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
const AVAILABLE_YEARS = [2026, 2025, 2024, 2023, 2022];
function centsToDisplay(cents) {
  return `$${(Number(cents) / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}
function centsToNumber(cents) {
  return Number(cents) / 100;
}
const DEDUCTION_ROWS = [
  {
    key: "mileageDeductionCents",
    label: "Mileage Deduction",
    description: "Standard IRS mileage rate applied to business miles driven",
    note: `${IRS_RATE_CENTS_PER_MILE}¢/mile (IRS ${IRS_RATE_YEAR} standard rate)`
  },
  {
    key: "fuelExpenseCents",
    label: "Fuel Expenses",
    description: "Diesel and fuel costs — deductible as business operating expense"
  },
  {
    key: "maintenanceExpenseCents",
    label: "Maintenance Expenses",
    description: "Truck repairs, parts, tires, and scheduled maintenance"
  },
  {
    key: "mealExpenseCents",
    label: "Meal Expenses",
    description: "Per diem meals while away from home on business"
  }
];
function TaxSummarySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48 mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-64 mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-80" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: ["mileage", "fuel", "maintenance", "meals"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-32 mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-40" })
    ] }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-40" }) }),
      ["r1", "r2", "r3", "r4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "px-5 py-4 border-b border-border last:border-0 flex justify-between items-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-36 mb-1.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-56" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24" })
          ]
        },
        k
      ))
    ] })
  ] });
}
function EmptyState({ year }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 text-center",
      "data-ocid": "tax-summary-empty",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { size: 28, className: "text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-display font-semibold text-foreground mb-2", children: [
          "No tax data for ",
          year
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm", children: "Start logging your mileage, fuel, maintenance, and meal expenses to see your estimated deductions here." })
      ]
    }
  );
}
function printSummary() {
  window.print();
}
function TaxSummaryPage() {
  const [selectedYear, setSelectedYear] = reactExports.useState(currentYear);
  const taxYear = BigInt(selectedYear);
  const { data, isLoading, isError } = useTaxSummary(taxYear);
  const isEmpty = data && data.mileageDeductionCents === 0n && data.fuelExpenseCents === 0n && data.maintenanceExpenseCents === 0n && data.mealExpenseCents === 0n;
  const runningTotals = [];
  if (data) {
    let running = 0n;
    for (const row of DEDUCTION_ROWS) {
      running += data[row.key];
      runningTotals.push(running);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Tax Summary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden print:block print:mb-6 print:pb-4 print:border-b print:border-gray-300", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-black", children: "TruckerTax Pro — Annual Tax Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-gray-600 mt-1", children: [
        "Tax Year ",
        selectedYear,
        " · Generated",
        " ",
        (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric"
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-gray-500 mt-0.5", children: [
        "IRS standard mileage rate: ",
        IRS_RATE_CENTS_PER_MILE,
        "¢/mile (",
        IRS_RATE_YEAR,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 print:p-0 print:space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Annual Tax Summary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
            "Estimated deductions for IRS filing — tax year ",
            selectedYear
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "tax-year-selector", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: String(selectedYear),
              onValueChange: (v) => setSelectedYear(Number(v)),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-28 h-9 font-mono text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: AVAILABLE_YEARS.map((y) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(y), className: "font-mono", children: y }, y)) })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2 h-9",
              onClick: printSummary,
              "data-ocid": "tax-export-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14 }),
                "Print / Save PDF"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-lg border border-primary/25 bg-primary/8 px-4 py-3 print:border-gray-300 print:bg-gray-50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FileText,
          {
            size: 15,
            className: "text-primary shrink-0 mt-0.5 print:text-black"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground print:text-gray-700", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground print:text-black", children: "IRS Standard Mileage Rate:" }),
          " ",
          IRS_RATE_CENTS_PER_MILE,
          " cents per mile for ",
          IRS_RATE_YEAR,
          " ",
          "business travel. Mileage deductions use this rate. Fuel expenses are deducted separately as actual costs."
        ] })
      ] }),
      isError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive",
          "data-ocid": "tax-error-banner",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 16 }),
            "Failed to load tax data. Please check your connection and try again."
          ]
        }
      ),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(TaxSummarySkeleton, {}),
      !isLoading && !isError && isEmpty && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { year: selectedYear }),
      data && !isEmpty && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg bg-primary/10 border border-primary/25 p-6 print:bg-white print:border-gray-400",
            "data-ocid": "tax-total-hero",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    size: 17,
                    className: "text-primary print:text-black"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-primary uppercase tracking-widest print:text-black", children: [
                  "Total Estimated Deduction — ",
                  selectedYear
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-5xl font-display font-bold text-foreground font-mono tabular-nums tracking-tight print:text-black", children: centsToDisplay(data.totalDeductionCents) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 print:text-gray-600", children: "Sum of all eligible deductions based on your logged expense data. Consult a licensed tax professional before filing." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 print:grid-cols-4 print:gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Mileage Deduction",
              value: centsToDisplay(data.mileageDeductionCents),
              subLabel: `${IRS_RATE_CENTS_PER_MILE}¢/mile rate`,
              badgeVariant: "green"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Fuel Expenses",
              value: centsToDisplay(data.fuelExpenseCents),
              subLabel: "Actual fuel costs",
              badgeVariant: "green"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Maintenance",
              value: centsToDisplay(data.maintenanceExpenseCents),
              subLabel: "Repairs & parts",
              badgeVariant: "green"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Meal Expenses",
              value: centsToDisplay(data.mealExpenseCents),
              subLabel: "Business meals",
              badgeVariant: "green"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-border bg-card overflow-hidden print:border-gray-300",
            "data-ocid": "tax-breakdown-table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-4 border-b border-border bg-muted/30 print:bg-gray-100 print:border-gray-300", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground print:text-black", children: "Itemized Deduction Breakdown" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 print:text-gray-500", children: "Category-by-category breakdown with running total" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-2.5 bg-muted/10 border-b border-border print:border-gray-200", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right w-28", children: "Amount" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right w-32", children: "Running Total" })
              ] }),
              DEDUCTION_ROWS.map((row, idx) => {
                const amount = data[row.key];
                const running = runningTotals[idx];
                const isLast = idx === DEDUCTION_ROWS.length - 1;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-4 items-center transition-colors hover:bg-muted/10 print:hover:bg-transparent ${!isLast ? "border-b border-border print:border-gray-200" : ""}`,
                    "data-ocid": `tax-row-${row.key}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground print:text-black", children: row.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 print:text-gray-500", children: [
                          row.description,
                          row.note && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 font-mono text-primary/80 print:text-gray-700", children: [
                            "· ",
                            row.note
                          ] })
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `font-mono text-sm tabular-nums text-right w-28 ${amount > 0n ? "text-foreground font-semibold print:text-black" : "text-muted-foreground"}`,
                          children: centsToDisplay(amount)
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm tabular-nums text-right w-32 text-muted-foreground print:text-gray-600", children: centsToDisplay(running) })
                    ]
                  },
                  row.key
                );
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-4 border-t-2 border-primary/30 bg-primary/5 print:border-gray-400 print:bg-gray-50", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-foreground uppercase tracking-wide print:text-black", children: "Total Deductions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-foreground text-right w-28 tabular-nums print:text-black", children: centsToDisplay(data.totalDeductionCents) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-primary text-right w-32 tabular-nums print:text-black", children: centsToDisplay(data.totalDeductionCents) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-5 print:border-gray-300", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground mb-3 print:text-black", children: "Deduction Contribution" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: DEDUCTION_ROWS.map((row) => {
            const amount = data[row.key];
            const total = data.totalDeductionCents;
            const pct = total > 0n ? Math.round(
              centsToNumber(amount) / centsToNumber(total) * 100
            ) : 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3",
                "data-ocid": `tax-bar-${row.key}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground w-36 shrink-0 print:text-gray-600", children: row.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1.5 rounded-full bg-muted overflow-hidden print:bg-gray-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full rounded-full bg-primary transition-all duration-500 print:bg-gray-700",
                      style: { width: `${pct}%` }
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground w-8 text-right shrink-0 print:text-gray-600", children: [
                    pct,
                    "%"
                  ] })
                ]
              },
              row.key
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 flex gap-3 print:border-gray-400 print:bg-gray-50",
            "data-ocid": "tax-disclaimer",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleAlert,
                {
                  size: 15,
                  className: "text-amber-400 shrink-0 mt-0.5 print:text-gray-600"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed print:text-gray-700", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-amber-400 print:text-black", children: "Important Disclaimer:" }),
                " ",
                "These figures are estimates based on your logged expense data and are provided for informational purposes only. IRS rules are subject to change. Always consult a qualified CPA or licensed tax professional before filing your return. TruckerTax Pro is not a licensed tax advisor and assumes no liability for filing decisions made based on these estimates."
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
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
      ` })
  ] });
}
export {
  TaxSummaryPage
};
