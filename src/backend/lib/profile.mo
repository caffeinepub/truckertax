import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Common "../types/common";
import T "../types/profile";

module {
  public func getProfile(
    profiles : Map.Map<Common.UserId, T.UserProfile>,
    userId : Common.UserId,
  ) : ?T.UserProfile {
    Runtime.trap("not implemented");
  };

  public func saveProfile(
    profiles : Map.Map<Common.UserId, T.UserProfile>,
    userId : Common.UserId,
    profile : T.UserProfile,
  ) {
    Runtime.trap("not implemented");
  };
};
