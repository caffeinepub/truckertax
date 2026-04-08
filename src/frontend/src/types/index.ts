export type {
  FuelEntryView,
  MaintenanceEntryView,
  MealEntryView,
  MileageEntryView,
  YtdSummary,
  TaxSummary,
  UserProfile,
  EntryId,
  TaxYear,
  Timestamp,
} from "../backend.d";

export { MaintenanceCategory } from "../backend.d";

export type ExpenseCategory = "fuel" | "maintenance" | "meals" | "mileage";

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
