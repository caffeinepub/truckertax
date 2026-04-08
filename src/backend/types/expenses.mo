import Common "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  // Mileage entry
  public type MileageEntry = {
    id : Common.EntryId;
    owner : Common.UserId;
    date : Common.Timestamp;
    startOdometer : Nat;
    endOdometer : Nat;
    purpose : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  // Fuel expense
  public type FuelEntry = {
    id : Common.EntryId;
    owner : Common.UserId;
    date : Common.Timestamp;
    gallons : Float;
    cost : Float;
    location : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  // Maintenance & repairs
  public type MaintenanceCategory = {
    #tires;
    #engine;
    #brakes;
    #transmission;
    #electrical;
    #bodyWork;
    #other;
  };

  public type MaintenanceEntry = {
    id : Common.EntryId;
    owner : Common.UserId;
    date : Common.Timestamp;
    category : MaintenanceCategory;
    amount : Float;
    description : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  // Meals & incidentals
  public type MealEntry = {
    id : Common.EntryId;
    owner : Common.UserId;
    date : Common.Timestamp;
    amount : Float;
    location : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  // Unified expense category for filtering/reporting
  public type ExpenseCategory = {
    #mileage;
    #fuel;
    #maintenance;
    #meals;
  };

  // Shared-safe versions for API boundary
  public type MileageEntryView = {
    id : Common.EntryId;
    date : Common.Timestamp;
    startOdometer : Nat;
    endOdometer : Nat;
    miles : Nat;
    purpose : Text;
    taxYear : Common.TaxYear;
    deductionCents : Nat;
    receiptBlob : ?Storage.ExternalBlob;
  };

  public type FuelEntryView = {
    id : Common.EntryId;
    date : Common.Timestamp;
    gallons : Float;
    cost : Float;
    location : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  public type MaintenanceEntryView = {
    id : Common.EntryId;
    date : Common.Timestamp;
    category : MaintenanceCategory;
    amount : Float;
    description : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  public type MealEntryView = {
    id : Common.EntryId;
    date : Common.Timestamp;
    amount : Float;
    location : Text;
    taxYear : Common.TaxYear;
    receiptBlob : ?Storage.ExternalBlob;
  };

  // Dashboard / reporting types
  public type YtdSummary = {
    taxYear : Common.TaxYear;
    totalMiles : Nat;
    mileageDeductionCents : Nat;
    fuelExpenseCents : Nat;
    maintenanceExpenseCents : Nat;
    mealExpenseCents : Nat;
    totalExpenseCents : Nat;
  };

  public type TaxSummary = {
    taxYear : Common.TaxYear;
    mileageDeductionCents : Nat;
    fuelExpenseCents : Nat;
    maintenanceExpenseCents : Nat;
    mealExpenseCents : Nat;
    totalDeductionCents : Nat;
  };
};
