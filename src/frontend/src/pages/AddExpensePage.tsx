import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  Fuel,
  MapPin,
  Paperclip,
  Route,
  Utensils,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import { ExternalBlob } from "../backend";
import { Layout } from "../components/Layout";
import {
  useAddFuelEntry,
  useAddMaintenanceEntry,
  useAddMealEntry,
  useAddMileageEntry,
} from "../hooks/useExpenses";
import { MaintenanceCategory } from "../types";

// ─── constants ───────────────────────────────────────────────────────────────
const IRS_RATE_CENTS = 72.5; // IRS 2026: $0.725 / mile

type TabId = "mileage" | "fuel" | "maintenance" | "meals";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "mileage", label: "Mileage", icon: <Route size={15} /> },
  { id: "fuel", label: "Fuel", icon: <Fuel size={15} /> },
  { id: "maintenance", label: "Maintenance", icon: <Wrench size={15} /> },
  { id: "meals", label: "Meals", icon: <Utensils size={15} /> },
];

const MAINTENANCE_OPTIONS: { value: MaintenanceCategory; label: string }[] = [
  { value: MaintenanceCategory.tires, label: "Tires" },
  { value: MaintenanceCategory.engine, label: "Engine" },
  { value: MaintenanceCategory.brakes, label: "Brakes" },
  { value: MaintenanceCategory.transmission, label: "Transmission" },
  { value: MaintenanceCategory.electrical, label: "Electrical" },
  { value: MaintenanceCategory.bodyWork, label: "Body Work" },
  { value: MaintenanceCategory.other, label: "Other" },
];

// ─── helpers ─────────────────────────────────────────────────────────────────
function dateToTimestamp(dateStr: string): bigint {
  return BigInt(new Date(`${dateStr}T12:00:00Z`).getTime()) * 1_000_000n;
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

async function fileToBlob(
  file: File,
  onProgress: (pct: number) => void,
): Promise<ExternalBlob> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  return ExternalBlob.fromBytes(bytes).withUploadProgress(onProgress);
}

function isNum(v: string) {
  return v !== "" && !Number.isNaN(Number.parseFloat(v));
}

function pos(v: string) {
  return isNum(v) && Number.parseFloat(v) > 0;
}

// ─── shared UI ───────────────────────────────────────────────────────────────
function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return (
    <p className="flex items-center gap-1.5 text-xs text-destructive mt-1.5">
      <AlertCircle size={11} className="shrink-0" />
      {msg}
    </p>
  );
}

function SuccessBanner({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary/30 border border-secondary/50 text-sm"
      data-ocid="success-banner"
    >
      <CheckCircle2 size={15} className="text-secondary-foreground shrink-0" />
      <span className="flex-1 text-secondary-foreground font-medium">
        {message}
      </span>
      <button
        type="button"
        onClick={onDismiss}
        className="text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Dismiss"
      >
        <X size={13} />
      </button>
    </div>
  );
}

interface ReceiptUploadProps {
  file: File | null;
  onChange: (file: File | null) => void;
  progress: number;
}

function ReceiptUpload({ file, onChange, progress }: ReceiptUploadProps) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
        Receipt (optional)
      </p>
      <label
        className="relative flex items-center gap-3 border border-dashed border-border rounded-lg p-3.5 cursor-pointer hover:border-primary/50 transition-smooth bg-muted/10"
        data-ocid="receipt-upload-zone"
      >
        <input
          type="file"
          accept="image/*,application/pdf"
          className="sr-only"
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
          data-ocid="receipt-file-input"
        />
        {file ? (
          <>
            <Paperclip size={14} className="text-primary shrink-0" />
            <span className="text-sm text-foreground truncate min-w-0 flex-1">
              {file.name}
            </span>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
              onClick={(e) => {
                e.preventDefault();
                onChange(null);
              }}
              aria-label="Remove file"
            >
              <X size={13} />
            </button>
          </>
        ) : (
          <>
            <Paperclip size={14} className="shrink-0 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Attach receipt — image or PDF
            </span>
          </>
        )}
        {progress > 0 && progress < 100 && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-border rounded-b-lg overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </label>
    </div>
  );
}

// ─── Mileage form ─────────────────────────────────────────────────────────────
interface MileageFields {
  date: string;
  startOdometer: string;
  endOdometer: string;
  purpose: string;
}

type MileageErrors = Partial<Record<keyof MileageFields, string>>;

function validateMileage(f: MileageFields): MileageErrors {
  const errs: MileageErrors = {};
  if (!f.date) errs.date = "Date is required";
  if (!isNum(f.startOdometer) || Number.parseFloat(f.startOdometer) < 0)
    errs.startOdometer = "Enter a valid start odometer reading";
  if (!isNum(f.endOdometer) || Number.parseFloat(f.endOdometer) < 0)
    errs.endOdometer = "Enter a valid end odometer reading";
  if (
    !errs.startOdometer &&
    !errs.endOdometer &&
    Number.parseFloat(f.endOdometer) <= Number.parseFloat(f.startOdometer)
  )
    errs.endOdometer = "End odometer must be greater than start";
  if (!f.purpose.trim()) errs.purpose = "Describe the route purpose";
  return errs;
}

function MileageForm() {
  const [fields, setFields] = useState<MileageFields>({
    date: todayStr(),
    startOdometer: "",
    endOdometer: "",
    purpose: "",
  });
  const [errors, setErrors] = useState<MileageErrors>({});
  const [receipt, setReceipt] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const mutation = useAddMileageEntry();

  const set = (k: keyof MileageFields) => (val: string) =>
    setFields((f) => ({ ...f, [k]: val }));

  const s = Number.parseFloat(fields.startOdometer);
  const e = Number.parseFloat(fields.endOdometer);
  const miles =
    isNum(fields.startOdometer) && isNum(fields.endOdometer) && e > s
      ? e - s
      : null;
  const deduction =
    miles !== null ? ((miles * IRS_RATE_CENTS) / 100).toFixed(2) : null;

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const errs = validateMileage(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void (await fileToBlob(receipt, setProgress));
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      startOdometer: BigInt(
        Math.round(Number.parseFloat(fields.startOdometer)),
      ),
      endOdometer: BigInt(Math.round(Number.parseFloat(fields.endOdometer))),
      purpose: fields.purpose.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear()),
    });
    setProgress(0);
    setFields({
      date: todayStr(),
      startOdometer: "",
      endOdometer: "",
      purpose: "",
    });
    setReceipt(null);
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {success && (
        <SuccessBanner
          message="Mileage entry saved successfully."
          onDismiss={() => setSuccess(false)}
        />
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="mil-date">Date</Label>
          <Input
            id="mil-date"
            type="date"
            value={fields.date}
            onChange={(ev) => set("date")(ev.target.value)}
            data-ocid="mileage-date"
          />
          <FieldError msg={errors.date} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="mil-purpose">Route Purpose</Label>
          <Input
            id="mil-purpose"
            placeholder="e.g. Delivery — Memphis to Nashville"
            value={fields.purpose}
            onChange={(ev) => set("purpose")(ev.target.value)}
            data-ocid="mileage-purpose"
          />
          <FieldError msg={errors.purpose} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="mil-start">Start Odometer (mi)</Label>
          <Input
            id="mil-start"
            type="number"
            min="0"
            step="1"
            placeholder="142500"
            value={fields.startOdometer}
            onChange={(ev) => set("startOdometer")(ev.target.value)}
            className="font-mono"
            data-ocid="mileage-start-odometer"
          />
          <FieldError msg={errors.startOdometer} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="mil-end">End Odometer (mi)</Label>
          <Input
            id="mil-end"
            type="number"
            min="0"
            step="1"
            placeholder="142873"
            value={fields.endOdometer}
            onChange={(ev) => set("endOdometer")(ev.target.value)}
            className="font-mono"
            data-ocid="mileage-end-odometer"
          />
          <FieldError msg={errors.endOdometer} />
        </div>
      </div>
      {miles !== null && (
        <div
          className="flex flex-wrap items-center gap-4 px-4 py-3 rounded-lg bg-muted/30 border border-border"
          data-ocid="mileage-calc-preview"
        >
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
              Miles Driven
            </p>
            <p className="font-mono text-lg font-semibold text-foreground">
              {miles.toLocaleString()}
            </p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
              Est. Deduction
            </p>
            <p className="font-mono text-lg font-semibold text-primary">
              ${deduction}
            </p>
          </div>
          <Badge
            variant="outline"
            className="ml-auto text-xs font-mono shrink-0"
          >
            72.5¢ / mi IRS 2026
          </Badge>
        </div>
      )}
      <ReceiptUpload file={receipt} onChange={setReceipt} progress={progress} />
      <Button
        type="submit"
        className="w-full sm:w-auto"
        disabled={mutation.isPending}
        data-ocid="mileage-submit"
      >
        {mutation.isPending ? "Saving…" : "Save Mileage Entry"}
      </Button>
    </form>
  );
}

// ─── Fuel form ────────────────────────────────────────────────────────────────
interface FuelFields {
  date: string;
  gallons: string;
  cost: string;
  location: string;
}

type FuelErrors = Partial<Record<keyof FuelFields, string>>;

function validateFuel(f: FuelFields): FuelErrors {
  const errs: FuelErrors = {};
  if (!f.date) errs.date = "Date is required";
  if (!pos(f.gallons))
    errs.gallons = "Enter valid gallons — must be greater than 0";
  if (!pos(f.cost)) errs.cost = "Enter a valid total cost";
  if (!f.location.trim()) errs.location = "Enter the fuel stop location";
  return errs;
}

function FuelForm() {
  const [fields, setFields] = useState<FuelFields>({
    date: todayStr(),
    gallons: "",
    cost: "",
    location: "",
  });
  const [errors, setErrors] = useState<FuelErrors>({});
  const [receipt, setReceipt] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const mutation = useAddFuelEntry();

  const set = (k: keyof FuelFields) => (val: string) =>
    setFields((f) => ({ ...f, [k]: val }));

  const ppg =
    pos(fields.gallons) && pos(fields.cost)
      ? (
          Number.parseFloat(fields.cost) / Number.parseFloat(fields.gallons)
        ).toFixed(3)
      : null;

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const errs = validateFuel(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void (await fileToBlob(receipt, setProgress));
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      gallons: Number.parseFloat(fields.gallons),
      cost: Number.parseFloat(fields.cost),
      location: fields.location.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear()),
    });
    setProgress(0);
    setFields({ date: todayStr(), gallons: "", cost: "", location: "" });
    setReceipt(null);
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {success && (
        <SuccessBanner
          message="Fuel entry saved successfully."
          onDismiss={() => setSuccess(false)}
        />
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="fuel-date">Date</Label>
          <Input
            id="fuel-date"
            type="date"
            value={fields.date}
            onChange={(ev) => set("date")(ev.target.value)}
            data-ocid="fuel-date"
          />
          <FieldError msg={errors.date} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="fuel-location">Location</Label>
          <Input
            id="fuel-location"
            placeholder="e.g. Pilot Travel Center, Memphis TN"
            value={fields.location}
            onChange={(ev) => set("location")(ev.target.value)}
            data-ocid="fuel-location"
          />
          <FieldError msg={errors.location} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="fuel-gallons">Gallons Pumped</Label>
          <Input
            id="fuel-gallons"
            type="number"
            min="0"
            step="0.001"
            placeholder="85.432"
            value={fields.gallons}
            onChange={(ev) => set("gallons")(ev.target.value)}
            className="font-mono"
            data-ocid="fuel-gallons"
          />
          <FieldError msg={errors.gallons} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="fuel-cost">Total Cost ($)</Label>
          <Input
            id="fuel-cost"
            type="number"
            min="0"
            step="0.01"
            placeholder="298.50"
            value={fields.cost}
            onChange={(ev) => set("cost")(ev.target.value)}
            className="font-mono"
            data-ocid="fuel-cost"
          />
          <FieldError msg={errors.cost} />
        </div>
      </div>
      {ppg && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-muted/30 border border-border">
          <MapPin size={13} className="text-muted-foreground shrink-0" />
          <span className="text-sm text-muted-foreground">
            Price per gallon:
          </span>
          <span className="font-mono text-sm font-semibold text-foreground">
            ${ppg}
          </span>
        </div>
      )}
      <ReceiptUpload file={receipt} onChange={setReceipt} progress={progress} />
      <Button
        type="submit"
        className="w-full sm:w-auto"
        disabled={mutation.isPending}
        data-ocid="fuel-submit"
      >
        {mutation.isPending ? "Saving…" : "Save Fuel Entry"}
      </Button>
    </form>
  );
}

// ─── Maintenance form ─────────────────────────────────────────────────────────
interface MaintenanceFields {
  date: string;
  category: MaintenanceCategory | "";
  amount: string;
  description: string;
}

type MaintenanceErrors = Partial<Record<keyof MaintenanceFields, string>>;

function validateMaintenance(f: MaintenanceFields): MaintenanceErrors {
  const errs: MaintenanceErrors = {};
  if (!f.date) errs.date = "Date is required";
  if (!f.category) errs.category = "Select a maintenance category";
  if (!pos(f.amount)) errs.amount = "Enter a valid amount";
  if (!f.description.trim()) errs.description = "Describe the work performed";
  return errs;
}

function MaintenanceForm() {
  const [fields, setFields] = useState<MaintenanceFields>({
    date: todayStr(),
    category: "",
    amount: "",
    description: "",
  });
  const [errors, setErrors] = useState<MaintenanceErrors>({});
  const [receipt, setReceipt] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const mutation = useAddMaintenanceEntry();

  const set = (k: keyof MaintenanceFields) => (val: string) =>
    setFields((f) => ({ ...f, [k]: val }));

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const errs = validateMaintenance(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void (await fileToBlob(receipt, setProgress));
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      category: fields.category as MaintenanceCategory,
      amount: Number.parseFloat(fields.amount),
      description: fields.description.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear()),
    });
    setProgress(0);
    setFields({ date: todayStr(), category: "", amount: "", description: "" });
    setReceipt(null);
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {success && (
        <SuccessBanner
          message="Maintenance entry saved successfully."
          onDismiss={() => setSuccess(false)}
        />
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="maint-date">Date</Label>
          <Input
            id="maint-date"
            type="date"
            value={fields.date}
            onChange={(ev) => set("date")(ev.target.value)}
            data-ocid="maintenance-date"
          />
          <FieldError msg={errors.date} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="maint-category">Category</Label>
          <Select
            value={fields.category}
            onValueChange={(v) =>
              setFields((f) => ({ ...f, category: v as MaintenanceCategory }))
            }
          >
            <SelectTrigger id="maint-category" data-ocid="maintenance-category">
              <SelectValue placeholder="Select category…" />
            </SelectTrigger>
            <SelectContent>
              {MAINTENANCE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError msg={errors.category} />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="maint-amount">Amount ($)</Label>
        <Input
          id="maint-amount"
          type="number"
          min="0"
          step="0.01"
          placeholder="450.00"
          value={fields.amount}
          onChange={(ev) => set("amount")(ev.target.value)}
          className="font-mono max-w-xs"
          data-ocid="maintenance-amount"
        />
        <FieldError msg={errors.amount} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="maint-description">Description</Label>
        <Textarea
          id="maint-description"
          placeholder="e.g. Replaced all 18 steer tires at Loves Truck Stop, Memphis TN"
          value={fields.description}
          onChange={(ev) => set("description")(ev.target.value)}
          rows={3}
          data-ocid="maintenance-description"
        />
        <FieldError msg={errors.description} />
      </div>
      <ReceiptUpload file={receipt} onChange={setReceipt} progress={progress} />
      <Button
        type="submit"
        className="w-full sm:w-auto"
        disabled={mutation.isPending}
        data-ocid="maintenance-submit"
      >
        {mutation.isPending ? "Saving…" : "Save Maintenance Entry"}
      </Button>
    </form>
  );
}

// ─── Meals form ───────────────────────────────────────────────────────────────
interface MealsFields {
  date: string;
  amount: string;
  location: string;
}

type MealsErrors = Partial<Record<keyof MealsFields, string>>;

function validateMeals(f: MealsFields): MealsErrors {
  const errs: MealsErrors = {};
  if (!f.date) errs.date = "Date is required";
  if (!pos(f.amount)) errs.amount = "Enter a valid meal amount";
  if (!f.location.trim()) errs.location = "Enter the restaurant or location";
  return errs;
}

function MealsForm() {
  const [fields, setFields] = useState<MealsFields>({
    date: todayStr(),
    amount: "",
    location: "",
  });
  const [errors, setErrors] = useState<MealsErrors>({});
  const [receipt, setReceipt] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const mutation = useAddMealEntry();

  const set = (k: keyof MealsFields) => (val: string) =>
    setFields((f) => ({ ...f, [k]: val }));

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const errs = validateMeals(fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    if (receipt) {
      void (await fileToBlob(receipt, setProgress));
    }
    await mutation.mutateAsync({
      date: dateToTimestamp(fields.date),
      amount: Number.parseFloat(fields.amount),
      location: fields.location.trim(),
      taxYear: BigInt(new Date(fields.date).getFullYear()),
    });
    setProgress(0);
    setFields({ date: todayStr(), amount: "", location: "" });
    setReceipt(null);
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {success && (
        <SuccessBanner
          message="Meal entry saved successfully."
          onDismiss={() => setSuccess(false)}
        />
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="meal-date">Date</Label>
          <Input
            id="meal-date"
            type="date"
            value={fields.date}
            onChange={(ev) => set("date")(ev.target.value)}
            data-ocid="meal-date"
          />
          <FieldError msg={errors.date} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="meal-amount">Amount ($)</Label>
          <Input
            id="meal-amount"
            type="number"
            min="0"
            step="0.01"
            placeholder="24.75"
            value={fields.amount}
            onChange={(ev) => set("amount")(ev.target.value)}
            className="font-mono"
            data-ocid="meal-amount"
          />
          <FieldError msg={errors.amount} />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="meal-location">Restaurant / Location</Label>
        <Input
          id="meal-location"
          placeholder="e.g. Iron Skillet, Petro Stopping Center, Dallas TX"
          value={fields.location}
          onChange={(ev) => set("location")(ev.target.value)}
          data-ocid="meal-location"
        />
        <FieldError msg={errors.location} />
      </div>
      <div className="px-4 py-3 rounded-lg bg-muted/20 border border-border text-sm text-muted-foreground">
        OTR drivers may deduct{" "}
        <span className="font-mono text-foreground font-semibold">80%</span> of
        meal costs incurred while away from home overnight — IRS Pub. 463.
      </div>
      <ReceiptUpload file={receipt} onChange={setReceipt} progress={progress} />
      <Button
        type="submit"
        className="w-full sm:w-auto"
        disabled={mutation.isPending}
        data-ocid="meal-submit"
      >
        {mutation.isPending ? "Saving…" : "Save Meal Entry"}
      </Button>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export function AddExpensePage() {
  const [activeTab, setActiveTab] = useState<TabId>("mileage");

  return (
    <Layout title="Add Expense">
      <div className="px-6 py-8 max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Add Expense
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Log a deductible expense. Each entry is saved to your{" "}
            {new Date().getFullYear()} tax record.
          </p>
        </div>

        {/* Tab bar */}
        <div
          className="flex items-center gap-1 p-1 rounded-lg bg-muted/40 border border-border"
          role="tablist"
          aria-label="Expense type"
          data-ocid="expense-tabs"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={[
                "flex items-center justify-center gap-2 flex-1 px-3 py-2 rounded-md text-sm font-medium transition-smooth",
                activeTab === tab.id
                  ? "bg-card text-foreground shadow-sm border border-border"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
              data-ocid={`tab-${tab.id}`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden text-xs">{tab.label.slice(0, 4)}</span>
            </button>
          ))}
        </div>

        {/* Form panel */}
        <div className="bg-card border border-border rounded-xl p-6">
          {activeTab === "mileage" && <MileageForm />}
          {activeTab === "fuel" && <FuelForm />}
          {activeTab === "maintenance" && <MaintenanceForm />}
          {activeTab === "meals" && <MealsForm />}
        </div>
      </div>
    </Layout>
  );
}
