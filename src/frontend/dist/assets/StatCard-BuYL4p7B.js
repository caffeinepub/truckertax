import { c as createLucideIcon, j as jsxRuntimeExports } from "./index-Dx4BBe-D.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const badgeClasses = {
  amber: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  green: "bg-primary/15 text-primary border border-primary/30",
  destructive: "bg-destructive/15 text-destructive border border-destructive/30",
  muted: "bg-muted/50 text-muted-foreground border border-border"
};
const trendIcons = {
  up: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 14, className: "text-primary" }),
  down: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { size: 14, className: "text-destructive" }),
  neutral: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14, className: "text-muted-foreground" })
};
function StatCard({
  label,
  value,
  subLabel,
  trend,
  trendLabel,
  badge,
  badgeVariant = "muted",
  icon,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative rounded-lg bg-card border border-border p-5 transition-smooth hover:border-border/80 ${className}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground tracking-wide uppercase text-xs", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            badge && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs font-mono px-2 py-0.5 rounded-full ${badgeClasses[badgeVariant]}`,
                children: badge
              }
            ),
            icon && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: icon })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-display font-semibold text-foreground font-mono tracking-tight", children: value }),
        (subLabel || trend && trendLabel) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-1.5", children: [
          trend && trendIcons[trend],
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: subLabel ?? trendLabel })
        ] })
      ]
    }
  );
}
export {
  StatCard as S,
  TrendingDown as T
};
