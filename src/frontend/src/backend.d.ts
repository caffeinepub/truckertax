import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface FuelEntryView {
    id: EntryId;
    receiptBlob?: ExternalBlob;
    cost: number;
    date: Timestamp;
    location: string;
    taxYear: TaxYear;
    gallons: number;
}
export type Timestamp = bigint;
export interface MaintenanceEntryView {
    id: EntryId;
    receiptBlob?: ExternalBlob;
    date: Timestamp;
    description: string;
    category: MaintenanceCategory;
    amount: number;
    taxYear: TaxYear;
}
export interface TaxSummary {
    mileageDeductionCents: bigint;
    fuelExpenseCents: bigint;
    mealExpenseCents: bigint;
    maintenanceExpenseCents: bigint;
    taxYear: TaxYear;
    totalDeductionCents: bigint;
}
export type TaxYear = bigint;
export interface MileageEntryView {
    id: EntryId;
    miles: bigint;
    endOdometer: bigint;
    receiptBlob?: ExternalBlob;
    date: Timestamp;
    deductionCents: bigint;
    startOdometer: bigint;
    purpose: string;
    taxYear: TaxYear;
}
export type UserId = Principal;
export interface MealEntryView {
    id: EntryId;
    receiptBlob?: ExternalBlob;
    date: Timestamp;
    amount: number;
    location: string;
    taxYear: TaxYear;
}
export interface YtdSummary {
    totalMiles: bigint;
    mileageDeductionCents: bigint;
    totalExpenseCents: bigint;
    fuelExpenseCents: bigint;
    mealExpenseCents: bigint;
    maintenanceExpenseCents: bigint;
    taxYear: TaxYear;
}
export type EntryId = bigint;
export interface UserProfile {
    name: string;
    taxYear: TaxYear;
}
export enum MaintenanceCategory {
    tires = "tires",
    brakes = "brakes",
    other = "other",
    transmission = "transmission",
    electrical = "electrical",
    bodyWork = "bodyWork",
    engine = "engine"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFuelEntry(date: Timestamp, gallons: number, cost: number, location: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<EntryId>;
    addMaintenanceEntry(date: Timestamp, category: MaintenanceCategory, amount: number, description: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<EntryId>;
    addMealEntry(date: Timestamp, amount: number, location: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<EntryId>;
    addMileageEntry(date: Timestamp, startOdometer: bigint, endOdometer: bigint, purpose: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<EntryId>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteFuelEntry(id: EntryId): Promise<boolean>;
    deleteMaintenanceEntry(id: EntryId): Promise<boolean>;
    deleteMealEntry(id: EntryId): Promise<boolean>;
    deleteMileageEntry(id: EntryId): Promise<boolean>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFuelEntries(taxYear: TaxYear | null): Promise<Array<FuelEntryView>>;
    getMaintenanceEntries(taxYear: TaxYear | null): Promise<Array<MaintenanceEntryView>>;
    getMealEntries(taxYear: TaxYear | null): Promise<Array<MealEntryView>>;
    getMileageEntries(taxYear: TaxYear | null): Promise<Array<MileageEntryView>>;
    getTaxSummary(taxYear: TaxYear): Promise<TaxSummary>;
    getUserProfile(user: UserId): Promise<UserProfile | null>;
    getYtdSummary(taxYear: TaxYear): Promise<YtdSummary>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateFuelEntry(id: EntryId, date: Timestamp, gallons: number, cost: number, location: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<boolean>;
    updateMaintenanceEntry(id: EntryId, date: Timestamp, category: MaintenanceCategory, amount: number, description: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<boolean>;
    updateMealEntry(id: EntryId, date: Timestamp, amount: number, location: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<boolean>;
    updateMileageEntry(id: EntryId, date: Timestamp, startOdometer: bigint, endOdometer: bigint, purpose: string, taxYear: TaxYear, receiptBlob: ExternalBlob | null): Promise<boolean>;
}
