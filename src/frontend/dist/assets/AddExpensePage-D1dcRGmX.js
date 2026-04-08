import { c as createLucideIcon, j as jsxRuntimeExports, r as reactExports } from "./index-Dx4BBe-D.js";
import { L as Label, I as Input, B as Badge, M as MaintenanceCategory } from "./label-D0939QWp.js";
import { c as cn, B as Button } from "./button-BNWZSQpl.js";
import { S as Select, n as SelectTrigger, o as SelectValue, p as SelectContent, q as SelectItem } from "./select-BMVVteGc.js";
import { L as Layout, n as useAddMileageEntry, o as useAddFuelEntry, p as useAddMaintenanceEntry, q as useAddMealEntry, X, C as CircleAlert, E as ExternalBlob } from "./useExpenses-CNnGv_Wy.js";
import { R as Route, F as Fuel, W as Wrench, U as Utensils } from "./wrench-BsM8wlQz.js";
import { C as CircleCheck } from "./circle-check-DmH9Hudc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M13.234 20.252 21 12.3", key: "1cbrk9" }],
  [
    "path",
    {
      d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",
      key: "1pkts6"
    }
  ]
];
const Paperclip = createLucideIcon("paperclip", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const IRS_RATE_CENTS = 72.5;
const TABS = [
  { id: "mileage", label: "Mileage", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { size: 15 }) },
  { id: "fuel", label: "Fuel", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Fuel, { size: 15 }) },
  { id: "maintenance", label: "Maintenance", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wrench, { size: 15 }) },
  { id: "meals", label: "Meals", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Utensils, { size: 15 }) }
];
const MAINTENANCE_OPTIONS = [
  { value: MaintenanceCategory.tires, label: "Tires" },
  { value: MaintenanceCategory.engine, label: "Engine" },
  { value: MaintenanceCategory.brakes, label: "Brakes" },
  { value: MaintenanceCategory.transmission, label: "Transmission" },
  { value: MaintenanceCategory.electrical, label: "Electrical" },
  { value: MaintenanceCategory.bodyWork, label: "Body Work" },
  { value: MaintenanceCategory.other, label: "Other" }
];
function dateToTimestamp(dateStr) {
  return BigInt((/* @__PURE__ */ new Date(`${dateStr}T12:00:00Z`)).getTime()) * 1000000n;
}
function todayStr() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
async function fileToBlob(file, onProgress) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  return ExternalBlob.fromBytes(bytes).withUploadProgress(onProgress);
}
function isNum(v) {
  return v !== "" && !Number.isNaN(Number.parseFloat(v));
}
function pos(v) {
  return isNum(v) && Number.parseFloat(v) > 0;
}
function FieldError({ msg }) {
  if (!msg) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-destructive mt-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 11, className: "shrink-0" }),
    msg
  ] });
}
function SuccessBanner({
  message,
  onDismiss
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary/30 border border-secondary/50 text-sm",
      "data-ocid": "success-banner",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 15, className: "text-secondary-foreground shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-secondary-foreground font-medium", children: message }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onDismiss,
            className: "text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Dismiss",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
          }
        )
      ]
    }
  );
}
function ReceiptUpload({ file, onChange, progress }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-wider text-muted-foreground font-medium", children: "Receipt (optional)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "label",
      {
        className: "relative flex items-center gap-3 border border-dashed border-border rounded-lg p-3.5 cursor-pointer hover:border-primary/50 transition-smooth bg-muted/10",
        "data-ocid": "receipt-upload-zone",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "file",
              accept: "image/*,application/pdf",
              className: "sr-only",
              onChange: (e) => {
                var _a;
                return onChange(((_a = e.target.files) == null ? void 0 : _a[0]) ?? null);
              },
              "data-ocid": "receipt-file-input"
            }
          ),
          file ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 14, className: "text-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground truncate min-w-0 flex-1", children: file.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "text-muted-foreground hover:text-foreground transition-colors shrink-0",
                onClick: (e) => {
                  e.preventDefault();
                  onChange(null);
                },
                "aria-label": "Remove file",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 14, className: "shrink-0 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Attach receipt — image or PDF" })
          ] }),
          progress > 0 && progress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-border rounded-b-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-primary transition-all duration-200",
              style: { width: `${progress}%` }
            }
          ) })
        ]
      }
    )
  ] });
}
function validateMileage(f) {
  const errs = {};
  if (!f.date) errs.date = "Date is required";
  if (!isNum(f.startOdometer) || Number.parseFloat(f.startOdometer) < 0)
    errs.startOdometer = "Enter a valid start odometer reading";
  if (!isNum(f.endOdometer) || Number.parseFloat(f.endOdometer) < 0)
    errs.endOdometer = "Enter a valid end odometer reading";
  if (!errs.startOdometer && !errs.endOdometer && Number.parseFloat(f.endOdometer) <= Number.parseFloat(f.startOdometer))
    errs.endOdometer = "End odometer must be greater than start";
  if (!f.purpose.trim()) errs.purpose = "Describe the route purpose";
  return errs;
}
function MileageForm() {
  const [fields, setFields] = reactExports.useState({
    date: todayStr(),
    startOdometer: "",
    endOdometer: "",
    purpose: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [receipt, setReceipt] = reactExports.useState(null);
  const [progress, setProgress] = reactExports.useState(0);
  const [success, setSuccess] = reactExports.useState(false);
  const mutation = useAddMileageEntry();
  const set = (k) => (val) => setFields((f) => ({ ...f, [k]: val }));
  const s = Number.parseFloat(fields.startOdometer);
  const e = Number.parseFloat(fields.endOdometer);
  const miles = isNum(fields.startOdometer) && isNum(fields.endOdometer) && e > s ? e - s : null;
  const deduction = miles !== null ? (miles * IRS_RATE_CENTS / 100).toFixed(2) : null;
  async function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validateMileage(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void await fileToBlob(receipt, setProgress);
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      startOdometer: BigInt(
        Math.round(Number.parseFloat(fields.startOdometer))
      ),
      endOdometer: BigInt(Math.round(Number.parseFloat(fields.endOdometer))),
      purpose: fields.purpose.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear())
    });
    setProgress(0);
    setFields({
      date: todayStr(),
      startOdometer: "",
      endOdometer: "",
      purpose: ""
    });
    setReceipt(null);
    setSuccess(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
    success && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SuccessBanner,
      {
        message: "Mileage entry saved successfully.",
        onDismiss: () => setSuccess(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mil-date", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "mil-date",
            type: "date",
            value: fields.date,
            onChange: (ev) => set("date")(ev.target.value),
            "data-ocid": "mileage-date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mil-purpose", children: "Route Purpose" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "mil-purpose",
            placeholder: "e.g. Delivery — Memphis to Nashville",
            value: fields.purpose,
            onChange: (ev) => set("purpose")(ev.target.value),
            "data-ocid": "mileage-purpose"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.purpose })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mil-start", children: "Start Odometer (mi)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "mil-start",
            type: "number",
            min: "0",
            step: "1",
            placeholder: "142500",
            value: fields.startOdometer,
            onChange: (ev) => set("startOdometer")(ev.target.value),
            className: "font-mono",
            "data-ocid": "mileage-start-odometer"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.startOdometer })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mil-end", children: "End Odometer (mi)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "mil-end",
            type: "number",
            min: "0",
            step: "1",
            placeholder: "142873",
            value: fields.endOdometer,
            onChange: (ev) => set("endOdometer")(ev.target.value),
            className: "font-mono",
            "data-ocid": "mileage-end-odometer"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.endOdometer })
      ] })
    ] }),
    miles !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-wrap items-center gap-4 px-4 py-3 rounded-lg bg-muted/30 border border-border",
        "data-ocid": "mileage-calc-preview",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-0.5", children: "Miles Driven" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-lg font-semibold text-foreground", children: miles.toLocaleString() })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-8 bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider mb-0.5", children: "Est. Deduction" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-lg font-semibold text-primary", children: [
              "$",
              deduction
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "ml-auto text-xs font-mono shrink-0",
              children: "72.5¢ / mi IRS 2026"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptUpload, { file: receipt, onChange: setReceipt, progress }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "submit",
        className: "w-full sm:w-auto",
        disabled: mutation.isPending,
        "data-ocid": "mileage-submit",
        children: mutation.isPending ? "Saving…" : "Save Mileage Entry"
      }
    )
  ] });
}
function validateFuel(f) {
  const errs = {};
  if (!f.date) errs.date = "Date is required";
  if (!pos(f.gallons))
    errs.gallons = "Enter valid gallons — must be greater than 0";
  if (!pos(f.cost)) errs.cost = "Enter a valid total cost";
  if (!f.location.trim()) errs.location = "Enter the fuel stop location";
  return errs;
}
function FuelForm() {
  const [fields, setFields] = reactExports.useState({
    date: todayStr(),
    gallons: "",
    cost: "",
    location: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [receipt, setReceipt] = reactExports.useState(null);
  const [progress, setProgress] = reactExports.useState(0);
  const [success, setSuccess] = reactExports.useState(false);
  const mutation = useAddFuelEntry();
  const set = (k) => (val) => setFields((f) => ({ ...f, [k]: val }));
  const ppg = pos(fields.gallons) && pos(fields.cost) ? (Number.parseFloat(fields.cost) / Number.parseFloat(fields.gallons)).toFixed(3) : null;
  async function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validateFuel(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void await fileToBlob(receipt, setProgress);
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      gallons: Number.parseFloat(fields.gallons),
      cost: Number.parseFloat(fields.cost),
      location: fields.location.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear())
    });
    setProgress(0);
    setFields({ date: todayStr(), gallons: "", cost: "", location: "" });
    setReceipt(null);
    setSuccess(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
    success && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SuccessBanner,
      {
        message: "Fuel entry saved successfully.",
        onDismiss: () => setSuccess(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuel-date", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fuel-date",
            type: "date",
            value: fields.date,
            onChange: (ev) => set("date")(ev.target.value),
            "data-ocid": "fuel-date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuel-location", children: "Location" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fuel-location",
            placeholder: "e.g. Pilot Travel Center, Memphis TN",
            value: fields.location,
            onChange: (ev) => set("location")(ev.target.value),
            "data-ocid": "fuel-location"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.location })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuel-gallons", children: "Gallons Pumped" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fuel-gallons",
            type: "number",
            min: "0",
            step: "0.001",
            placeholder: "85.432",
            value: fields.gallons,
            onChange: (ev) => set("gallons")(ev.target.value),
            className: "font-mono",
            "data-ocid": "fuel-gallons"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.gallons })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fuel-cost", children: "Total Cost ($)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "fuel-cost",
            type: "number",
            min: "0",
            step: "0.01",
            placeholder: "298.50",
            value: fields.cost,
            onChange: (ev) => set("cost")(ev.target.value),
            className: "font-mono",
            "data-ocid": "fuel-cost"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.cost })
      ] })
    ] }),
    ppg && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 rounded-lg bg-muted/30 border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 13, className: "text-muted-foreground shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Price per gallon:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-sm font-semibold text-foreground", children: [
        "$",
        ppg
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptUpload, { file: receipt, onChange: setReceipt, progress }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "submit",
        className: "w-full sm:w-auto",
        disabled: mutation.isPending,
        "data-ocid": "fuel-submit",
        children: mutation.isPending ? "Saving…" : "Save Fuel Entry"
      }
    )
  ] });
}
function validateMaintenance(f) {
  const errs = {};
  if (!f.date) errs.date = "Date is required";
  if (!f.category) errs.category = "Select a maintenance category";
  if (!pos(f.amount)) errs.amount = "Enter a valid amount";
  if (!f.description.trim()) errs.description = "Describe the work performed";
  return errs;
}
function MaintenanceForm() {
  const [fields, setFields] = reactExports.useState({
    date: todayStr(),
    category: "",
    amount: "",
    description: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [receipt, setReceipt] = reactExports.useState(null);
  const [progress, setProgress] = reactExports.useState(0);
  const [success, setSuccess] = reactExports.useState(false);
  const mutation = useAddMaintenanceEntry();
  const set = (k) => (val) => setFields((f) => ({ ...f, [k]: val }));
  async function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validateMaintenance(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void await fileToBlob(receipt, setProgress);
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      category: fields.category,
      amount: Number.parseFloat(fields.amount),
      description: fields.description.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear())
    });
    setProgress(0);
    setFields({ date: todayStr(), category: "", amount: "", description: "" });
    setReceipt(null);
    setSuccess(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
    success && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SuccessBanner,
      {
        message: "Maintenance entry saved successfully.",
        onDismiss: () => setSuccess(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "maint-date", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "maint-date",
            type: "date",
            value: fields.date,
            onChange: (ev) => set("date")(ev.target.value),
            "data-ocid": "maintenance-date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "maint-category", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: fields.category,
            onValueChange: (v) => setFields((f) => ({ ...f, category: v })),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "maint-category", "data-ocid": "maintenance-category", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select category…" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MAINTENANCE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.category })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "maint-amount", children: "Amount ($)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "maint-amount",
          type: "number",
          min: "0",
          step: "0.01",
          placeholder: "450.00",
          value: fields.amount,
          onChange: (ev) => set("amount")(ev.target.value),
          className: "font-mono max-w-xs",
          "data-ocid": "maintenance-amount"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.amount })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "maint-description", children: "Description" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "maint-description",
          placeholder: "e.g. Replaced all 18 steer tires at Loves Truck Stop, Memphis TN",
          value: fields.description,
          onChange: (ev) => set("description")(ev.target.value),
          rows: 3,
          "data-ocid": "maintenance-description"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.description })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptUpload, { file: receipt, onChange: setReceipt, progress }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "submit",
        className: "w-full sm:w-auto",
        disabled: mutation.isPending,
        "data-ocid": "maintenance-submit",
        children: mutation.isPending ? "Saving…" : "Save Maintenance Entry"
      }
    )
  ] });
}
function validateMeals(f) {
  const errs = {};
  if (!f.date) errs.date = "Date is required";
  if (!pos(f.amount)) errs.amount = "Enter a valid meal amount";
  if (!f.location.trim()) errs.location = "Enter the restaurant or location";
  return errs;
}
function MealsForm() {
  const [fields, setFields] = reactExports.useState({
    date: todayStr(),
    amount: "",
    location: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [receipt, setReceipt] = reactExports.useState(null);
  const [progress, setProgress] = reactExports.useState(0);
  const [success, setSuccess] = reactExports.useState(false);
  const mutation = useAddMealEntry();
  const set = (k) => (val) => setFields((f) => ({ ...f, [k]: val }));
  async function handleSubmit(ev) {
    ev.preventDefault();
    const errs = validateMeals(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void await fileToBlob(receipt, setProgress);
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      amount: Number.parseFloat(fields.amount),
      location: fields.location.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear())
    });
    setProgress(0);
    setFields({ date: todayStr(), amount: "", location: "" });
    setReceipt(null);
    setSuccess(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
    success && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SuccessBanner,
      {
        message: "Meal entry saved successfully.",
        onDismiss: () => setSuccess(false)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "meal-date", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "meal-date",
            type: "date",
            value: fields.date,
            onChange: (ev) => set("date")(ev.target.value),
            "data-ocid": "meal-date"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "meal-amount", children: "Amount ($)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "meal-amount",
            type: "number",
            min: "0",
            step: "0.01",
            placeholder: "24.75",
            value: fields.amount,
            onChange: (ev) => set("amount")(ev.target.value),
            className: "font-mono",
            "data-ocid": "meal-amount"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.amount })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "meal-location", children: "Restaurant / Location" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "meal-location",
          placeholder: "e.g. Iron Skillet, Petro Stopping Center, Dallas TX",
          value: fields.location,
          onChange: (ev) => set("location")(ev.target.value),
          "data-ocid": "meal-location"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { msg: errors.location })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 rounded-lg bg-muted/20 border border-border text-sm text-muted-foreground", children: [
      "OTR drivers may deduct",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground font-semibold", children: "80%" }),
      " of meal costs incurred while away from home overnight — IRS Pub. 463."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptUpload, { file: receipt, onChange: setReceipt, progress }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        type: "submit",
        className: "w-full sm:w-auto",
        disabled: mutation.isPending,
        "data-ocid": "meal-submit",
        children: mutation.isPending ? "Saving…" : "Save Meal Entry"
      }
    )
  ] });
}
function AddExpensePage() {
  const [activeTab, setActiveTab] = reactExports.useState("mileage");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Add Expense", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-8 max-w-3xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Add Expense" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
        "Log a deductible expense. Each entry is saved to your",
        " ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " tax record."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center gap-1 p-1 rounded-lg bg-muted/40 border border-border",
        role: "tablist",
        "aria-label": "Expense type",
        "data-ocid": "expense-tabs",
        children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            role: "tab",
            type: "button",
            "aria-selected": activeTab === tab.id,
            onClick: () => setActiveTab(tab.id),
            className: [
              "flex items-center justify-center gap-2 flex-1 px-3 py-2 rounded-md text-sm font-medium transition-smooth",
              activeTab === tab.id ? "bg-card text-foreground shadow-sm border border-border" : "text-muted-foreground hover:text-foreground"
            ].join(" "),
            "data-ocid": `tab-${tab.id}`,
            children: [
              tab.icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: tab.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sm:hidden text-xs", children: tab.label.slice(0, 4) })
            ]
          },
          tab.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6", children: [
      activeTab === "mileage" && /* @__PURE__ */ jsxRuntimeExports.jsx(MileageForm, {}),
      activeTab === "fuel" && /* @__PURE__ */ jsxRuntimeExports.jsx(FuelForm, {}),
      activeTab === "maintenance" && /* @__PURE__ */ jsxRuntimeExports.jsx(MaintenanceForm, {}),
      activeTab === "meals" && /* @__PURE__ */ jsxRuntimeExports.jsx(MealsForm, {})
    ] })
  ] }) });
}
export {
  AddExpensePage
};
