import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import ProfileTypes "types/profile";
import ExpenseTypes "types/expenses";
import ProfileMixin "mixins/profile-api";
import ExpensesMixin "mixins/expenses-api";
import Common "types/common";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage infrastructure
  include MixinObjectStorage();

  // Profile state
  let userProfiles = Map.empty<Common.UserId, ProfileTypes.UserProfile>();
  include ProfileMixin(accessControlState, userProfiles);

  // Expense state
  let mileageEntries = List.empty<ExpenseTypes.MileageEntry>();
  let fuelEntries = List.empty<ExpenseTypes.FuelEntry>();
  let maintenanceEntries = List.empty<ExpenseTypes.MaintenanceEntry>();
  let mealEntries = List.empty<ExpenseTypes.MealEntry>();
  var nextExpenseIdValue : Nat = 0;
  let nextExpenseId = { var value = nextExpenseIdValue };

  include ExpensesMixin(
    accessControlState,
    mileageEntries,
    fuelEntries,
    maintenanceEntries,
    mealEntries,
    nextExpenseId,
  );
};
