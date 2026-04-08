import Runtime "mo:core/Runtime";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import Storage "mo:caffeineai-object-storage/Storage";
import Common "../types/common";
import T "../types/expenses";
import ExpensesLib "../lib/expenses";

mixin (
  accessControlState : AccessControl.AccessControlState,
  mileageEntries : List.List<T.MileageEntry>,
  fuelEntries : List.List<T.FuelEntry>,
  maintenanceEntries : List.List<T.MaintenanceEntry>,
  mealEntries : List.List<T.MealEntry>,
  nextExpenseId : { var value : Nat },
) {
  // ─── Mileage ────────────────────────────────────────────────────────────────

  public shared ({ caller }) func addMileageEntry(
    date : Common.Timestamp,
    startOdometer : Nat,
    endOdometer : Nat,
    purpose : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Common.EntryId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = nextExpenseId.value;
    nextExpenseId.value += 1;
    ExpensesLib.addMileage(mileageEntries, id, caller, date, startOdometer, endOdometer, purpose, taxYear, receiptBlob);
  };

  public query ({ caller }) func getMileageEntries(taxYear : ?Common.TaxYear) : async [T.MileageEntryView] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.getMileageEntries(mileageEntries, caller, taxYear);
  };

  public shared ({ caller }) func updateMileageEntry(
    id : Common.EntryId,
    date : Common.Timestamp,
    startOdometer : Nat,
    endOdometer : Nat,
    purpose : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.updateMileage(mileageEntries, caller, id, date, startOdometer, endOdometer, purpose, taxYear, receiptBlob);
  };

  public shared ({ caller }) func deleteMileageEntry(id : Common.EntryId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.deleteMileage(mileageEntries, caller, id);
  };

  // ─── Fuel ───────────────────────────────────────────────────────────────────

  public shared ({ caller }) func addFuelEntry(
    date : Common.Timestamp,
    gallons : Float,
    cost : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Common.EntryId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = nextExpenseId.value;
    nextExpenseId.value += 1;
    ExpensesLib.addFuel(fuelEntries, id, caller, date, gallons, cost, location, taxYear, receiptBlob);
  };

  public query ({ caller }) func getFuelEntries(taxYear : ?Common.TaxYear) : async [T.FuelEntryView] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.getFuelEntries(fuelEntries, caller, taxYear);
  };

  public shared ({ caller }) func updateFuelEntry(
    id : Common.EntryId,
    date : Common.Timestamp,
    gallons : Float,
    cost : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.updateFuel(fuelEntries, caller, id, date, gallons, cost, location, taxYear, receiptBlob);
  };

  public shared ({ caller }) func deleteFuelEntry(id : Common.EntryId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.deleteFuel(fuelEntries, caller, id);
  };

  // ─── Maintenance ─────────────────────────────────────────────────────────────

  public shared ({ caller }) func addMaintenanceEntry(
    date : Common.Timestamp,
    category : T.MaintenanceCategory,
    amount : Float,
    description : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Common.EntryId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = nextExpenseId.value;
    nextExpenseId.value += 1;
    ExpensesLib.addMaintenance(maintenanceEntries, id, caller, date, category, amount, description, taxYear, receiptBlob);
  };

  public query ({ caller }) func getMaintenanceEntries(taxYear : ?Common.TaxYear) : async [T.MaintenanceEntryView] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.getMaintenanceEntries(maintenanceEntries, caller, taxYear);
  };

  public shared ({ caller }) func updateMaintenanceEntry(
    id : Common.EntryId,
    date : Common.Timestamp,
    category : T.MaintenanceCategory,
    amount : Float,
    description : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.updateMaintenance(maintenanceEntries, caller, id, date, category, amount, description, taxYear, receiptBlob);
  };

  public shared ({ caller }) func deleteMaintenanceEntry(id : Common.EntryId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.deleteMaintenance(maintenanceEntries, caller, id);
  };

  // ─── Meals ───────────────────────────────────────────────────────────────────

  public shared ({ caller }) func addMealEntry(
    date : Common.Timestamp,
    amount : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Common.EntryId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let id = nextExpenseId.value;
    nextExpenseId.value += 1;
    ExpensesLib.addMeal(mealEntries, id, caller, date, amount, location, taxYear, receiptBlob);
  };

  public query ({ caller }) func getMealEntries(taxYear : ?Common.TaxYear) : async [T.MealEntryView] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.getMealEntries(mealEntries, caller, taxYear);
  };

  public shared ({ caller }) func updateMealEntry(
    id : Common.EntryId,
    date : Common.Timestamp,
    amount : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.updateMeal(mealEntries, caller, id, date, amount, location, taxYear, receiptBlob);
  };

  public shared ({ caller }) func deleteMealEntry(id : Common.EntryId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.deleteMeal(mealEntries, caller, id);
  };

  // ─── Reporting ───────────────────────────────────────────────────────────────

  public query ({ caller }) func getYtdSummary(taxYear : Common.TaxYear) : async T.YtdSummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.getYtdSummary(mileageEntries, fuelEntries, maintenanceEntries, mealEntries, caller, taxYear);
  };

  public query ({ caller }) func getTaxSummary(taxYear : Common.TaxYear) : async T.TaxSummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExpensesLib.getTaxSummary(mileageEntries, fuelEntries, maintenanceEntries, mealEntries, caller, taxYear);
  };
};
