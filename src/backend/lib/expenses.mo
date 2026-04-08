import List "mo:core/List";
import Principal "mo:core/Principal";
import Float "mo:core/Float";
import Int "mo:core/Int";
import Common "../types/common";
import T "../types/expenses";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  // IRS 2026 mileage rate: 72.5 cents per mile = 725 tenth-cents per mile
  // deduction = miles * 725 / 10 (integer arithmetic, truncated)
  func milesToCents(miles : Nat) : Nat {
    miles * 725 / 10;
  };

  func floatToCents(amount : Float) : Nat {
    let cents = amount * 100.0;
    if (cents < 0.0) { 0 } else {
      let intCents : Int = cents.toInt();
      Int.abs(intCents);
    };
  };

  func matchesOwner(owner : Common.UserId, entryOwner : Common.UserId) : Bool {
    Principal.equal(entryOwner, owner);
  };

  func matchesTaxYear(taxYear : ?Common.TaxYear, entryTaxYear : Common.TaxYear) : Bool {
    switch (taxYear) {
      case null { true };
      case (?y) { entryTaxYear == y };
    };
  };

  // ─── Mileage ────────────────────────────────────────────────────────────────

  public func addMileage(
    entries : List.List<T.MileageEntry>,
    nextId : Nat,
    owner : Common.UserId,
    date : Common.Timestamp,
    startOdometer : Nat,
    endOdometer : Nat,
    purpose : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Nat {
    let entry : T.MileageEntry = {
      id = nextId;
      owner;
      date;
      startOdometer;
      endOdometer;
      purpose;
      taxYear;
      receiptBlob;
    };
    entries.add(entry);
    nextId;
  };

  public func getMileageEntries(
    entries : List.List<T.MileageEntry>,
    owner : Common.UserId,
    taxYear : ?Common.TaxYear,
  ) : [T.MileageEntryView] {
    entries.filter(func(e) {
      matchesOwner(owner, e.owner) and matchesTaxYear(taxYear, e.taxYear)
    }).map<T.MileageEntry, T.MileageEntryView>(func(e) {
      let miles = if (e.endOdometer >= e.startOdometer) { e.endOdometer - e.startOdometer } else { 0 };
      {
        id = e.id;
        date = e.date;
        startOdometer = e.startOdometer;
        endOdometer = e.endOdometer;
        miles;
        purpose = e.purpose;
        taxYear = e.taxYear;
        deductionCents = milesToCents(miles);
        receiptBlob = e.receiptBlob;
      }
    }).toArray();
  };

  public func updateMileage(
    entries : List.List<T.MileageEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
    date : Common.Timestamp,
    startOdometer : Nat,
    endOdometer : Nat,
    purpose : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Bool {
    var found = false;
    entries.mapInPlace(func(e) {
      if (e.id == id and Principal.equal(e.owner, owner)) {
        found := true;
        { e with date; startOdometer; endOdometer; purpose; taxYear; receiptBlob };
      } else { e };
    });
    found;
  };

  public func deleteMileage(
    entries : List.List<T.MileageEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
  ) : Bool {
    let sizeBefore = entries.size();
    let filtered = entries.filter(func(e) {
      not (e.id == id and Principal.equal(e.owner, owner))
    });
    entries.clear();
    entries.append(filtered);
    entries.size() < sizeBefore;
  };

  // ─── Fuel ───────────────────────────────────────────────────────────────────

  public func addFuel(
    entries : List.List<T.FuelEntry>,
    nextId : Nat,
    owner : Common.UserId,
    date : Common.Timestamp,
    gallons : Float,
    cost : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Nat {
    let entry : T.FuelEntry = {
      id = nextId;
      owner;
      date;
      gallons;
      cost;
      location;
      taxYear;
      receiptBlob;
    };
    entries.add(entry);
    nextId;
  };

  public func getFuelEntries(
    entries : List.List<T.FuelEntry>,
    owner : Common.UserId,
    taxYear : ?Common.TaxYear,
  ) : [T.FuelEntryView] {
    entries.filter(func(e) {
      matchesOwner(owner, e.owner) and matchesTaxYear(taxYear, e.taxYear)
    }).map<T.FuelEntry, T.FuelEntryView>(func(e) {
      {
        id = e.id;
        date = e.date;
        gallons = e.gallons;
        cost = e.cost;
        location = e.location;
        taxYear = e.taxYear;
        receiptBlob = e.receiptBlob;
      }
    }).toArray();
  };

  public func updateFuel(
    entries : List.List<T.FuelEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
    date : Common.Timestamp,
    gallons : Float,
    cost : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Bool {
    var found = false;
    entries.mapInPlace(func(e) {
      if (e.id == id and Principal.equal(e.owner, owner)) {
        found := true;
        { e with date; gallons; cost; location; taxYear; receiptBlob };
      } else { e };
    });
    found;
  };

  public func deleteFuel(
    entries : List.List<T.FuelEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
  ) : Bool {
    let sizeBefore = entries.size();
    let filtered = entries.filter(func(e) {
      not (e.id == id and Principal.equal(e.owner, owner))
    });
    entries.clear();
    entries.append(filtered);
    entries.size() < sizeBefore;
  };

  // ─── Maintenance ─────────────────────────────────────────────────────────────

  public func addMaintenance(
    entries : List.List<T.MaintenanceEntry>,
    nextId : Nat,
    owner : Common.UserId,
    date : Common.Timestamp,
    category : T.MaintenanceCategory,
    amount : Float,
    description : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Nat {
    let entry : T.MaintenanceEntry = {
      id = nextId;
      owner;
      date;
      category;
      amount;
      description;
      taxYear;
      receiptBlob;
    };
    entries.add(entry);
    nextId;
  };

  public func getMaintenanceEntries(
    entries : List.List<T.MaintenanceEntry>,
    owner : Common.UserId,
    taxYear : ?Common.TaxYear,
  ) : [T.MaintenanceEntryView] {
    entries.filter(func(e) {
      matchesOwner(owner, e.owner) and matchesTaxYear(taxYear, e.taxYear)
    }).map<T.MaintenanceEntry, T.MaintenanceEntryView>(func(e) {
      {
        id = e.id;
        date = e.date;
        category = e.category;
        amount = e.amount;
        description = e.description;
        taxYear = e.taxYear;
        receiptBlob = e.receiptBlob;
      }
    }).toArray();
  };

  public func updateMaintenance(
    entries : List.List<T.MaintenanceEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
    date : Common.Timestamp,
    category : T.MaintenanceCategory,
    amount : Float,
    description : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Bool {
    var found = false;
    entries.mapInPlace(func(e) {
      if (e.id == id and Principal.equal(e.owner, owner)) {
        found := true;
        { e with date; category; amount; description; taxYear; receiptBlob };
      } else { e };
    });
    found;
  };

  public func deleteMaintenance(
    entries : List.List<T.MaintenanceEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
  ) : Bool {
    let sizeBefore = entries.size();
    let filtered = entries.filter(func(e) {
      not (e.id == id and Principal.equal(e.owner, owner))
    });
    entries.clear();
    entries.append(filtered);
    entries.size() < sizeBefore;
  };

  // ─── Meals ───────────────────────────────────────────────────────────────────

  public func addMeal(
    entries : List.List<T.MealEntry>,
    nextId : Nat,
    owner : Common.UserId,
    date : Common.Timestamp,
    amount : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Nat {
    let entry : T.MealEntry = {
      id = nextId;
      owner;
      date;
      amount;
      location;
      taxYear;
      receiptBlob;
    };
    entries.add(entry);
    nextId;
  };

  public func getMealEntries(
    entries : List.List<T.MealEntry>,
    owner : Common.UserId,
    taxYear : ?Common.TaxYear,
  ) : [T.MealEntryView] {
    entries.filter(func(e) {
      matchesOwner(owner, e.owner) and matchesTaxYear(taxYear, e.taxYear)
    }).map<T.MealEntry, T.MealEntryView>(func(e) {
      {
        id = e.id;
        date = e.date;
        amount = e.amount;
        location = e.location;
        taxYear = e.taxYear;
        receiptBlob = e.receiptBlob;
      }
    }).toArray();
  };

  public func updateMeal(
    entries : List.List<T.MealEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
    date : Common.Timestamp,
    amount : Float,
    location : Text,
    taxYear : Common.TaxYear,
    receiptBlob : ?Storage.ExternalBlob,
  ) : Bool {
    var found = false;
    entries.mapInPlace(func(e) {
      if (e.id == id and Principal.equal(e.owner, owner)) {
        found := true;
        { e with date; amount; location; taxYear; receiptBlob };
      } else { e };
    });
    found;
  };

  public func deleteMeal(
    entries : List.List<T.MealEntry>,
    owner : Common.UserId,
    id : Common.EntryId,
  ) : Bool {
    let sizeBefore = entries.size();
    let filtered = entries.filter(func(e) {
      not (e.id == id and Principal.equal(e.owner, owner))
    });
    entries.clear();
    entries.append(filtered);
    entries.size() < sizeBefore;
  };

  // ─── Reporting ───────────────────────────────────────────────────────────────

  public func getYtdSummary(
    mileageEntries : List.List<T.MileageEntry>,
    fuelEntries : List.List<T.FuelEntry>,
    maintenanceEntries : List.List<T.MaintenanceEntry>,
    mealEntries : List.List<T.MealEntry>,
    owner : Common.UserId,
    taxYear : Common.TaxYear,
  ) : T.YtdSummary {
    let myMileage = mileageEntries.filter(func(e) {
      Principal.equal(e.owner, owner) and e.taxYear == taxYear
    });
    let myFuel = fuelEntries.filter(func(e) {
      Principal.equal(e.owner, owner) and e.taxYear == taxYear
    });
    let myMaintenance = maintenanceEntries.filter(func(e) {
      Principal.equal(e.owner, owner) and e.taxYear == taxYear
    });
    let myMeals = mealEntries.filter(func(e) {
      Principal.equal(e.owner, owner) and e.taxYear == taxYear
    });

    let totalMiles = myMileage.foldLeft(0, func(acc, e) {
      acc + (if (e.endOdometer >= e.startOdometer) { e.endOdometer - e.startOdometer } else { 0 })
    });
    let mileageDeductionCents = milesToCents(totalMiles);
    let fuelExpenseCents = myFuel.foldLeft(0, func(acc, e) {
      acc + floatToCents(e.cost)
    });
    let maintenanceExpenseCents = myMaintenance.foldLeft(0, func(acc, e) {
      acc + floatToCents(e.amount)
    });
    let mealExpenseCents = myMeals.foldLeft(0, func(acc, e) {
      acc + floatToCents(e.amount)
    });

    {
      taxYear;
      totalMiles;
      mileageDeductionCents;
      fuelExpenseCents;
      maintenanceExpenseCents;
      mealExpenseCents;
      totalExpenseCents = mileageDeductionCents + fuelExpenseCents + maintenanceExpenseCents + mealExpenseCents;
    };
  };

  public func getTaxSummary(
    mileageEntries : List.List<T.MileageEntry>,
    fuelEntries : List.List<T.FuelEntry>,
    maintenanceEntries : List.List<T.MaintenanceEntry>,
    mealEntries : List.List<T.MealEntry>,
    owner : Common.UserId,
    taxYear : Common.TaxYear,
  ) : T.TaxSummary {
    let ytd = getYtdSummary(mileageEntries, fuelEntries, maintenanceEntries, mealEntries, owner, taxYear);
    {
      taxYear;
      mileageDeductionCents = ytd.mileageDeductionCents;
      fuelExpenseCents = ytd.fuelExpenseCents;
      maintenanceExpenseCents = ytd.maintenanceExpenseCents;
      mealExpenseCents = ytd.mealExpenseCents;
      totalDeductionCents = ytd.totalExpenseCents;
    };
  };
};
