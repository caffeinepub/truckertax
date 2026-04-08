import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { CategoryBadge } from "../components/CategoryBadge";
import { Layout } from "../components/Layout";
import { LoadingPage } from "../components/LoadingSpinner";
import {
  useDeleteFuelEntry,
  useDeleteMaintenanceEntry,
  useDeleteMealEntry,
  useDeleteMileageEntry,
  useFuelEntries,
  useMaintenanceEntries,
  useMealEntries,
  useMileageEntries,
  useUpdateFuelEntry,
  useUpdateMaintenanceEntry,
  useUpdateMealEntry,
  useUpdateMileageEntry,
} from "../hooks/useExpenses";
import type {
  EntryId,
  ExpenseCategory,
  FuelEntryView,
  MaintenanceEntryView,
  MealEntryView,
  MileageEntryView,
} from "../types";
import { MaintenanceCategory } from "../types";

// ─── constants ──────────────────────────────────────────────────────────────
const TAX_YEAR = BigInt(new Date().getFullYear());
const PAGE_SIZE = 20;

const MAINTENANCE_CATEGORIES = Object.values(
  MaintenanceCategory,
) as MaintenanceCategory[];

// ─── helpers ─────────────────────────────────────────────────────────────────
function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function toDateInput(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toISOString().slice(0, 10);
}

function fromDateInput(s: string): bigint {
  return BigInt(new Date(`${s}T00:00:00`).getTime()) * 1_000_000n;
}

function dollars(n: number): string {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// ─── unified row type ────────────────────────────────────────────────────────
interface UnifiedEntry {
  id: bigint;
  category: ExpenseCategory;
  date: bigint;
  amount: string;
  primaryLabel: string;
  secondaryLabel?: string;
  rawAmount: number;
  raw: FuelEntryView | MaintenanceEntryView | MealEntryView | MileageEntryView;
}

function toUnified(
  fuel: FuelEntryView[],
  maint: MaintenanceEntryView[],
  meals: MealEntryView[],
  mileage: MileageEntryView[],
): UnifiedEntry[] {
  const rows: UnifiedEntry[] = [];
  for (const e of fuel)
    rows.push({
      id: e.id,
      category: "fuel",
      date: e.date,
      amount: dollars(e.cost),
      rawAmount: e.cost,
      primaryLabel: e.location,
      secondaryLabel: `${e.gallons.toFixed(1)} gal`,
      raw: e,
    });
  for (const e of maint)
    rows.push({
      id: e.id,
      category: "maintenance",
      date: e.date,
      amount: dollars(e.amount),
      rawAmount: e.amount,
      primaryLabel: e.description,
      secondaryLabel: e.category,
      raw: e,
    });
  for (const e of meals)
    rows.push({
      id: e.id,
      category: "meals",
      date: e.date,
      amount: dollars(e.amount),
      rawAmount: e.amount,
      primaryLabel: e.location,
      secondaryLabel: "Meal",
      raw: e,
    });
  for (const e of mileage)
    rows.push({
      id: e.id,
      category: "mileage",
      date: e.date,
      amount: `$${(Number(e.deductionCents) / 100).toFixed(2)}`,
      rawAmount: Number(e.deductionCents) / 100,
      primaryLabel: e.purpose,
      secondaryLabel: `${Number(e.miles).toLocaleString()} mi`,
      raw: e,
    });
  return rows.sort((a, b) => Number(b.date - a.date));
}

// ─── edit forms ──────────────────────────────────────────────────────────────
function EditFuelForm({
  entry,
  onClose,
}: { entry: FuelEntryView; onClose: () => void }) {
  const update = useUpdateFuelEntry();
  const [form, setForm] = useState({
    date: toDateInput(entry.date),
    gallons: String(entry.gallons),
    cost: String(entry.cost),
    location: entry.location,
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await update.mutateAsync({
      id: entry.id,
      date: fromDateInput(form.date),
      gallons: Number.parseFloat(form.gallons),
      cost: Number.parseFloat(form.cost),
      location: form.location,
      taxYear: entry.taxYear,
    });
    toast.success("Fuel entry updated");
    onClose();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="ef-date">Date</Label>
          <Input
            id="ef-date"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ef-loc">Location</Label>
          <Input
            id="ef-loc"
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="Truck stop name"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ef-gal">Gallons</Label>
          <Input
            id="ef-gal"
            type="number"
            step="0.1"
            value={form.gallons}
            onChange={(e) => set("gallons", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ef-cost">Total Cost ($)</Label>
          <Input
            id="ef-cost"
            type="number"
            step="0.01"
            value={form.cost}
            onChange={(e) => set("cost", e.target.value)}
            required
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

function EditMaintenanceForm({
  entry,
  onClose,
}: { entry: MaintenanceEntryView; onClose: () => void }) {
  const update = useUpdateMaintenanceEntry();
  const [form, setForm] = useState({
    date: toDateInput(entry.date),
    category: entry.category,
    amount: String(entry.amount),
    description: entry.description,
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await update.mutateAsync({
      id: entry.id,
      date: fromDateInput(form.date),
      category: form.category as MaintenanceCategory,
      amount: Number.parseFloat(form.amount),
      description: form.description,
      taxYear: entry.taxYear,
    });
    toast.success("Maintenance entry updated");
    onClose();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="em-date">Date</Label>
          <Input
            id="em-date"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="em-cat">Category</Label>
          <Select
            value={form.category}
            onValueChange={(v) => set("category", v)}
          >
            <SelectTrigger id="em-cat">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MAINTENANCE_CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="em-amt">Amount ($)</Label>
          <Input
            id="em-amt"
            type="number"
            step="0.01"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5 col-span-2">
          <Label htmlFor="em-desc">Description</Label>
          <Input
            id="em-desc"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            required
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

function EditMealForm({
  entry,
  onClose,
}: { entry: MealEntryView; onClose: () => void }) {
  const update = useUpdateMealEntry();
  const [form, setForm] = useState({
    date: toDateInput(entry.date),
    amount: String(entry.amount),
    location: entry.location,
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await update.mutateAsync({
      id: entry.id,
      date: fromDateInput(form.date),
      amount: Number.parseFloat(form.amount),
      location: form.location,
      taxYear: entry.taxYear,
    });
    toast.success("Meal entry updated");
    onClose();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="eml-date">Date</Label>
          <Input
            id="eml-date"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="eml-loc">Location</Label>
          <Input
            id="eml-loc"
            value={form.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="Diner name or city"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="eml-amt">Amount ($)</Label>
          <Input
            id="eml-amt"
            type="number"
            step="0.01"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
            required
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

function EditMileageForm({
  entry,
  onClose,
}: { entry: MileageEntryView; onClose: () => void }) {
  const update = useUpdateMileageEntry();
  const [form, setForm] = useState({
    date: toDateInput(entry.date),
    startOdo: String(entry.startOdometer),
    endOdo: String(entry.endOdometer),
    purpose: entry.purpose,
  });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    await update.mutateAsync({
      id: entry.id,
      date: fromDateInput(form.date),
      startOdometer: BigInt(form.startOdo),
      endOdometer: BigInt(form.endOdo),
      purpose: form.purpose,
      taxYear: entry.taxYear,
    });
    toast.success("Mileage entry updated");
    onClose();
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="emi-date">Date</Label>
          <Input
            id="emi-date"
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5 col-span-2">
          <Label htmlFor="emi-pur">Purpose</Label>
          <Input
            id="emi-pur"
            value={form.purpose}
            onChange={(e) => set("purpose", e.target.value)}
            placeholder="Delivery route description"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="emi-start">Start Odometer</Label>
          <Input
            id="emi-start"
            type="number"
            value={form.startOdo}
            onChange={(e) => set("startOdo", e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="emi-end">End Odometer</Label>
          <Input
            id="emi-end"
            type="number"
            value={form.endOdo}
            onChange={(e) => set("endOdo", e.target.value)}
            required
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={update.isPending}>
          {update.isPending ? "Saving…" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

// ─── edit modal dispatcher ────────────────────────────────────────────────────
function EditModal({
  entry,
  onClose,
}: { entry: UnifiedEntry; onClose: () => void }) {
  const title = {
    fuel: "Edit Fuel Entry",
    maintenance: "Edit Maintenance Entry",
    meals: "Edit Meal Entry",
    mileage: "Edit Mileage Entry",
  }[entry.category];
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="sm:max-w-lg bg-card border-border"
        data-ocid="edit-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-base">{title}</DialogTitle>
        </DialogHeader>
        <Separator className="bg-border" />
        <div className="pt-1">
          {entry.category === "fuel" && (
            <EditFuelForm
              entry={entry.raw as FuelEntryView}
              onClose={onClose}
            />
          )}
          {entry.category === "maintenance" && (
            <EditMaintenanceForm
              entry={entry.raw as MaintenanceEntryView}
              onClose={onClose}
            />
          )}
          {entry.category === "meals" && (
            <EditMealForm
              entry={entry.raw as MealEntryView}
              onClose={onClose}
            />
          )}
          {entry.category === "mileage" && (
            <EditMileageForm
              entry={entry.raw as MileageEntryView}
              onClose={onClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── expense row ─────────────────────────────────────────────────────────────
interface RowProps {
  entry: UnifiedEntry;
  onEdit: (e: UnifiedEntry) => void;
  onDelete: (e: UnifiedEntry) => void;
}

function ExpenseRow({ entry, onEdit, onDelete }: RowProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3.5 rounded-lg bg-card border border-border hover:bg-muted/20 transition-colors duration-150 group"
      data-ocid="expense-row"
    >
      <CategoryBadge category={entry.category} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {entry.primaryLabel}
        </p>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
          <span>{formatDate(entry.date)}</span>
          {entry.secondaryLabel && (
            <span className="truncate">{entry.secondaryLabel}</span>
          )}
        </div>
      </div>
      <span className="font-mono text-sm font-semibold text-foreground tabular-nums shrink-0">
        {entry.amount}
      </span>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted"
          onClick={() => onEdit(entry)}
          aria-label="Edit entry"
          data-ocid="expense-edit-btn"
        >
          <Pencil size={12} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          onClick={() => onDelete(entry)}
          aria-label="Delete entry"
          data-ocid="expense-delete-btn"
        >
          <Trash2 size={12} />
        </Button>
      </div>
    </div>
  );
}

// ─── empty state ─────────────────────────────────────────────────────────────
function EmptyState({ filtered }: { filtered: boolean }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="expenses-empty-state"
    >
      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
        <AlertCircle size={20} className="text-muted-foreground" />
      </div>
      <p className="text-sm font-semibold text-foreground">
        {filtered ? "No matching entries" : "No expenses logged yet"}
      </p>
      <p className="text-xs text-muted-foreground mt-1 max-w-xs">
        {filtered
          ? "Try adjusting your filters or search term."
          : "Start tracking your deductible expenses to maximize your tax savings."}
      </p>
      {!filtered && (
        <Link to="/add-expense" className="mt-4">
          <Button size="sm" className="gap-1.5" data-ocid="empty-add-btn">
            <Plus size={13} /> Add First Expense
          </Button>
        </Link>
      )}
    </div>
  );
}

// ─── main page ───────────────────────────────────────────────────────────────
type CategoryFilter = "all" | ExpenseCategory;

export function ExpensesPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);
  const [editEntry, setEditEntry] = useState<UnifiedEntry | null>(null);
  const [deleteEntry, setDeleteEntry] = useState<UnifiedEntry | null>(null);

  const { data: fuelData = [], isLoading: fuelLoading } =
    useFuelEntries(TAX_YEAR);
  const { data: maintData = [], isLoading: maintLoading } =
    useMaintenanceEntries(TAX_YEAR);
  const { data: mealData = [], isLoading: mealLoading } =
    useMealEntries(TAX_YEAR);
  const { data: mileData = [], isLoading: mileLoading } =
    useMileageEntries(TAX_YEAR);

  const deleteFuel = useDeleteFuelEntry();
  const deleteMaint = useDeleteMaintenanceEntry();
  const deleteMeal = useDeleteMealEntry();
  const deleteMile = useDeleteMileageEntry();

  const isLoading = fuelLoading || maintLoading || mealLoading || mileLoading;

  const allEntries = useMemo(
    () =>
      toUnified(
        fuelData as FuelEntryView[],
        maintData as MaintenanceEntryView[],
        mealData as MealEntryView[],
        mileData as MileageEntryView[],
      ),
    [fuelData, maintData, mealData, mileData],
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const fromTs = dateFrom ? fromDateInput(dateFrom) : null;
    const toTs = dateTo ? fromDateInput(dateTo) + 86_400_000_000_000n : null;

    return allEntries.filter((e) => {
      if (categoryFilter !== "all" && e.category !== categoryFilter)
        return false;
      if (fromTs && e.date < fromTs) return false;
      if (toTs && e.date > toTs) return false;
      if (
        q &&
        !e.primaryLabel.toLowerCase().includes(q) &&
        !e.secondaryLabel?.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [allEntries, categoryFilter, search, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  function resetPage() {
    setPage(1);
  }

  function clearFilters() {
    setSearch("");
    setDateFrom("");
    setDateTo("");
    setCategoryFilter("all");
    setPage(1);
  }

  const hasFilters = search || dateFrom || dateTo || categoryFilter !== "all";
  const totals: Record<CategoryFilter, number> = useMemo(
    () => ({
      all: allEntries.length,
      fuel: allEntries.filter((e) => e.category === "fuel").length,
      maintenance: allEntries.filter((e) => e.category === "maintenance")
        .length,
      meals: allEntries.filter((e) => e.category === "meals").length,
      mileage: allEntries.filter((e) => e.category === "mileage").length,
    }),
    [allEntries],
  );

  async function confirmDelete(entry: UnifiedEntry) {
    const id = entry.id as EntryId;
    try {
      if (entry.category === "fuel") await deleteFuel.mutateAsync(id);
      else if (entry.category === "maintenance")
        await deleteMaint.mutateAsync(id);
      else if (entry.category === "meals") await deleteMeal.mutateAsync(id);
      else await deleteMile.mutateAsync(id);
      toast.success("Entry deleted");
    } catch {
      toast.error("Failed to delete entry");
    }
    setDeleteEntry(null);
  }

  return (
    <Layout title="Expenses">
      <div className="flex flex-col h-full">
        {/* Page header */}
        <div className="px-6 pt-6 pb-4 border-b border-border bg-card">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-display font-semibold text-foreground leading-tight">
                Expenses
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                {new Date().getFullYear()} tax year · {allEntries.length} total
                entries
              </p>
            </div>
            <Link to="/add-expense">
              <Button
                size="sm"
                className="gap-1.5 shrink-0"
                data-ocid="expenses-add-btn"
              >
                <Plus size={14} /> Add Entry
              </Button>
            </Link>
          </div>

          {/* Category tabs */}
          <div className="mt-4">
            <Tabs
              value={categoryFilter}
              onValueChange={(v) => {
                setCategoryFilter(v as CategoryFilter);
                resetPage();
              }}
              data-ocid="category-tabs"
            >
              <TabsList className="bg-muted/30 border border-border h-9">
                {(
                  [
                    "all",
                    "fuel",
                    "maintenance",
                    "meals",
                    "mileage",
                  ] as CategoryFilter[]
                ).map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="capitalize text-xs gap-1.5"
                    data-ocid={`tab-${cat}`}
                  >
                    {cat === "all" ? "All" : cat}
                    <Badge
                      variant="secondary"
                      className="h-4 min-w-[18px] px-1 text-[10px] font-mono bg-muted/60 text-muted-foreground border-0"
                    >
                      {totals[cat]}
                    </Badge>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Search + date range */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              />
              <Input
                className="pl-8 h-8 text-xs bg-background"
                placeholder="Search entries…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetPage();
                }}
                data-ocid="expenses-search"
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Input
                type="date"
                className="h-8 text-xs w-36 bg-background"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  resetPage();
                }}
                aria-label="From date"
                data-ocid="date-from"
              />
              <span>–</span>
              <Input
                type="date"
                className="h-8 text-xs w-36 bg-background"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  resetPage();
                }}
                aria-label="To date"
                data-ocid="date-to"
              />
            </div>
            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-xs text-muted-foreground gap-1"
                onClick={clearFilters}
                data-ocid="clear-filters-btn"
              >
                <X size={12} /> Clear
              </Button>
            )}
            <span className="ml-auto text-xs text-muted-foreground font-mono tabular-nums">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        {/* List body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {isLoading ? (
            <LoadingPage />
          ) : paginated.length === 0 ? (
            <EmptyState filtered={!!hasFilters} />
          ) : (
            <div className="space-y-1.5">
              {paginated.map((entry) => (
                <ExpenseRow
                  key={`${entry.category}-${entry.id}`}
                  entry={entry}
                  onEdit={setEditEntry}
                  onDelete={setDeleteEntry}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-6 py-3 border-t border-border bg-card flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-mono">
              Page {safePage} of {totalPages} · showing{" "}
              {(safePage - 1) * PAGE_SIZE + 1}–
              {Math.min(safePage * PAGE_SIZE, filtered.length)} of{" "}
              {filtered.length}
            </span>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                data-ocid="page-prev"
              >
                <ChevronLeft size={13} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                data-ocid="page-next"
              >
                <ChevronRight size={13} />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit modal */}
      {editEntry && (
        <EditModal entry={editEntry} onClose={() => setEditEntry(null)} />
      )}

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteEntry}
        onOpenChange={(open) => !open && setDeleteEntry(null)}
      >
        <AlertDialogContent
          className="bg-card border-border"
          data-ocid="delete-confirm-dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Delete this entry?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              {deleteEntry && (
                <>
                  <strong className="text-foreground">
                    {deleteEntry.primaryLabel}
                  </strong>{" "}
                  · {deleteEntry.amount} · {formatDate(deleteEntry.date)}
                  <br />
                  This action cannot be undone.
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="bg-transparent"
              data-ocid="delete-cancel-btn"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteEntry && confirmDelete(deleteEntry)}
              data-ocid="delete-confirm-btn"
            >
              Delete Entry
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
