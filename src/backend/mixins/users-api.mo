import Types "../types/users";
import Common "../types/common";
import UserLib "../lib/users";
import List "mo:core/List";

mixin (users : List.List<Types.UserProfile>) {
  /// Auto-creates profile on first login; updates username if provided
  public shared ({ caller }) func registerOrUpdateProfile(username : Text) : async Types.UserProfilePublic {
    let profile = UserLib.ensureProfile(users, caller, username);
    profile.toPublic();
  };

  /// Returns the caller's own profile
  public shared query ({ caller }) func getMyProfile() : async ?Types.UserProfilePublic {
    UserLib.getProfile(users, caller);
  };

  /// Returns a user profile by principal
  public query func getUserProfile(principal : Common.UserId) : async ?Types.UserProfilePublic {
    UserLib.getProfile(users, principal);
  };
};
