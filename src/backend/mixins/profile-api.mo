import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import ProfileLib "../lib/profile";
import Common "../types/common";
import T "../types/profile";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Common.UserId, T.UserProfile>,
) {
  public query ({ caller }) func getCallerUserProfile() : async ?T.UserProfile {
    Runtime.trap("not implemented");
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : T.UserProfile) : async () {
    Runtime.trap("not implemented");
  };

  public query ({ caller }) func getUserProfile(user : Common.UserId) : async ?T.UserProfile {
    Runtime.trap("not implemented");
  };
};
