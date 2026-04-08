import { j as jsxRuntimeExports, L as LoadingPage, a as Link } from "./index-Dx4BBe-D.js";
import { u as useUserProfile, a as useYtdSummary, L as Layout, C as CircleAlert } from "./useExpenses-CNnGv_Wy.js";
import { S as StatCard } from "./StatCard-BuYL4p7B.js";
import { P as Plus } from "./plus-DgMZgkUD.js";
import { R as Route, F as Fuel, W as Wrench, U as Utensils } from "./wrench-BsM8wlQz.js";
import "./button-BNWZSQpl.js";
function formatDollars(cents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  }).format(Number(cents) / 100);
}
function formatMiles(miles) {
  return new Intl.NumberFormat("en-US").format(Number(miles));
}
function CategoryBar({
  label,
  value,
  total,
  barClass,
  icon
}) {
  const pct = total === 0n ? 0 : Math.min(100, Math.round(Number(value) / Number(total) * 100));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground shrink-0", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono tabular-nums text-foreground", children: formatDollars(value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `h-full rounded-full transition-all duration-700 ${barClass}`,
          style: { width: `${pct}%` }
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground w-9 text-right tabular-nums shrink-0", children: [
      pct,
      "%"
    ] })
  ] });
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 text-center",
      "data-ocid": "dashboard-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 28, className: "text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-2", children: "No entries yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-6", children: "Start logging expenses and mileage. Your YTD totals and deductions will appear here automatically." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/add-expense",
            className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90",
            "data-ocid": "empty-add-expense-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
              "Log First Entry"
            ]
          }
        )
      ]
    }
  );
}
function StatsSection({ ytd }) {
  const totalExpenseCents = ytd.fuelExpenseCents + ytd.maintenanceExpenseCents + ytd.mealExpenseCents;
  const totalDeductions = ytd.mileageDeductionCents + totalExpenseCents;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Mileage",
          value: `${formatMiles(ytd.totalMiles)} mi`,
          badge: "YTD",
          badgeVariant: "muted",
          subLabel: "Calculated from mileage logs",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 17 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Mileage Deduction",
          value: formatDollars(ytd.mileageDeductionCents),
          badge: "IRS Rate",
          badgeVariant: "green",
          subLabel: "Federal standard mileage rate",
          trend: "up",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 17 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Deductions",
          value: formatDollars(totalDeductions),
          badge: "YTD",
          badgeVariant: "green",
          subLabel: "Mileage + all expense categories",
          trend: "up",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 17 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg bg-card border border-border p-5 space-y-5",
          "data-ocid": "expense-breakdown-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wider", children: "Expense Breakdown" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground tabular-nums", children: [
                formatDollars(totalExpenseCents),
                " total"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryBar,
                {
                  label: "Fuel",
                  value: ytd.fuelExpenseCents,
                  total: totalExpenseCents,
                  barClass: "bg-amber-500",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Fuel, { size: 16 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryBar,
                {
                  label: "Maintenance",
                  value: ytd.maintenanceExpenseCents,
                  total: totalExpenseCents,
                  barClass: "bg-primary",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { size: 16 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryBar,
                {
                  label: "Meals",
                  value: ytd.mealExpenseCents,
                  total: totalExpenseCents,
                  barClass: "bg-destructive",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 16 })
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Fuel Expenses",
            value: formatDollars(ytd.fuelExpenseCents),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Fuel, { size: 16 }),
            badge: "Fuel",
            badgeVariant: "amber"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Maintenance Expenses",
            value: formatDollars(ytd.maintenanceExpenseCents),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { size: 16 }),
            badge: "Maint.",
            badgeVariant: "muted"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          StatCard,
          {
            label: "Meal Expenses",
            value: formatDollars(ytd.mealExpenseCents),
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 16 }),
            badge: "Meals",
            badgeVariant: "destructive"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg bg-muted/20 border border-border p-4 flex flex-wrap items-center gap-3",
        "data-ocid": "quick-actions-bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono uppercase tracking-widest text-muted-foreground shrink-0", children: "Quick actions" }),
          [
            {
              label: "Log Fuel",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Fuel, { size: 14, className: "text-amber-400" })
            },
            {
              label: "Log Mileage",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 14, className: "text-primary" })
            },
            {
              label: "Log Maintenance",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { size: 14, className: "text-muted-foreground" })
            },
            {
              label: "Log Meal",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 14, className: "text-destructive" })
            }
          ].map(({ label, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/add-expense",
              className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-card border border-border text-sm text-foreground hover:border-primary/50 transition-smooth",
              "data-ocid": `quick-${label.toLowerCase().replace(/\s+/g, "-")}-btn`,
              children: [
                icon,
                label
              ]
            },
            label
          ))
        ]
      }
    )
  ] });
}
function DashboardPage() {
  const { data: profile, isLoading: profileLoading } = useUserProfile();
  const taxYear = (profile == null ? void 0 : profile.taxYear) ?? BigInt((/* @__PURE__ */ new Date()).getFullYear());
  const { data: ytd, isLoading: ytdLoading, isError } = useYtdSummary(taxYear);
  if (profileLoading || ytdLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingPage, {});
  const driverName = (profile == null ? void 0 : profile.name) ?? "Driver";
  const displayYear = Number(taxYear);
  const hasData = ytd && (ytd.totalMiles > 0n || ytd.fuelExpenseCents > 0n || ytd.maintenanceExpenseCents > 0n || ytd.mealExpenseCents > 0n);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-6 max-w-5xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1", children: [
          "Tax Year ",
          displayYear
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-display font-semibold text-foreground", children: [
          "Welcome back, ",
          driverName
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          "Jan 1 – Dec 31, ",
          displayYear,
          " · YTD Summary"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/add-expense",
          className: "shrink-0 self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold transition-smooth hover:opacity-90 shadow-sm",
          "data-ocid": "add-expense-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            "Add Expense"
          ]
        }
      )
    ] }),
    isError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 16 }),
      "Failed to load summary data. Please refresh and try again."
    ] }),
    !hasData ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(StatsSection, { ytd })
  ] }) });
}
export {
  DashboardPage
};
