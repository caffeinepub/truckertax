import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  EntryId,
  FuelEntryView,
  MaintenanceEntryView,
  MealEntryView,
  MileageEntryView,
  TaxSummary,
  TaxYear,
  Timestamp,
  UserProfile,
  YtdSummary,
} from "../types";
import { MaintenanceCategory } from "../types";

const currentYear = BigInt(new Date().getFullYear());

// --- Profile ---
export function useUserProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveUserProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["userProfile"] }),
  });
}

// --- YTD Summary ---
export function useYtdSummary(taxYear: TaxYear = currentYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<YtdSummary>({
    queryKey: ["ytdSummary", taxYear.toString()],
    queryFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.getYtdSummary(taxYear);
    },
    enabled: !!actor && !isFetching,
  });
}

// --- Tax Summary ---
export function useTaxSummary(taxYear: TaxYear = currentYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<TaxSummary>({
    queryKey: ["taxSummary", taxYear.toString()],
    queryFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.getTaxSummary(taxYear);
    },
    enabled: !!actor && !isFetching,
  });
}

// --- Mileage ---
export function useMileageEntries(taxYear: TaxYear | null = currentYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MileageEntryView[]>({
    queryKey: ["mileageEntries", taxYear?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMileageEntries(taxYear);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMileageEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      date: Timestamp;
      startOdometer: bigint;
      endOdometer: bigint;
      purpose: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addMileageEntry(
        args.date,
        args.startOdometer,
        args.endOdometer,
        args.purpose,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mileageEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

export function useUpdateMileageEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: EntryId;
      date: Timestamp;
      startOdometer: bigint;
      endOdometer: bigint;
      purpose: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateMileageEntry(
        args.id,
        args.date,
        args.startOdometer,
        args.endOdometer,
        args.purpose,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mileageEntries"] }),
  });
}

export function useDeleteMileageEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntryId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteMileageEntry(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mileageEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

// --- Fuel ---
export function useFuelEntries(taxYear: TaxYear | null = currentYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FuelEntryView[]>({
    queryKey: ["fuelEntries", taxYear?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFuelEntries(taxYear);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddFuelEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      date: Timestamp;
      gallons: number;
      cost: number;
      location: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addFuelEntry(
        args.date,
        args.gallons,
        args.cost,
        args.location,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fuelEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

export function useUpdateFuelEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: EntryId;
      date: Timestamp;
      gallons: number;
      cost: number;
      location: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateFuelEntry(
        args.id,
        args.date,
        args.gallons,
        args.cost,
        args.location,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fuelEntries"] }),
  });
}

export function useDeleteFuelEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntryId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteFuelEntry(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["fuelEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

// --- Maintenance ---
export function useMaintenanceEntries(taxYear: TaxYear | null = currentYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MaintenanceEntryView[]>({
    queryKey: ["maintenanceEntries", taxYear?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMaintenanceEntries(taxYear);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMaintenanceEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      date: Timestamp;
      category: MaintenanceCategory;
      amount: number;
      description: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addMaintenanceEntry(
        args.date,
        args.category,
        args.amount,
        args.description,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["maintenanceEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

export function useUpdateMaintenanceEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: EntryId;
      date: Timestamp;
      category: MaintenanceCategory;
      amount: number;
      description: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateMaintenanceEntry(
        args.id,
        args.date,
        args.category,
        args.amount,
        args.description,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["maintenanceEntries"] }),
  });
}

export function useDeleteMaintenanceEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntryId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteMaintenanceEntry(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["maintenanceEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

// --- Meals ---
export function useMealEntries(taxYear: TaxYear | null = currentYear) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MealEntryView[]>({
    queryKey: ["mealEntries", taxYear?.toString() ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMealEntries(taxYear);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMealEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      date: Timestamp;
      amount: number;
      location: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addMealEntry(
        args.date,
        args.amount,
        args.location,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mealEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

export function useUpdateMealEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: {
      id: EntryId;
      date: Timestamp;
      amount: number;
      location: string;
      taxYear: TaxYear;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateMealEntry(
        args.id,
        args.date,
        args.amount,
        args.location,
        args.taxYear,
        null,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["mealEntries"] }),
  });
}

export function useDeleteMealEntry() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: EntryId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteMealEntry(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mealEntries"] });
      qc.invalidateQueries({ queryKey: ["ytdSummary"] });
    },
  });
}

export { MaintenanceCategory };
