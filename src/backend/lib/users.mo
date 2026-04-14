import Types "../types/users";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

module {
  public func ensureProfile(
    users : List.List<Types.UserProfile>,
    caller : Common.UserId,
    username : Text,
  ) : Types.UserProfile {
    switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?existing) {
        if (username != "") { existing.username := username };
        existing;
      };
      case null {
        let uname = if (username != "") username else generateUsername(caller);
        let profile : Types.UserProfile = {
          principal = caller;
          var username = uname;
          var reputationScore = 0;
          var tier = #bronze;
          var contributionCount = 0;
          createdAt = Time.now();
        };
        users.add(profile);
        profile;
      };
    };
  };

  public func getProfile(
    users : List.List<Types.UserProfile>,
    principal : Common.UserId,
  ) : ?Types.UserProfilePublic {
    switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, principal))) {
      case (?u) ?toPublic(u);
      case null null;
    };
  };

  public func toPublic(self : Types.UserProfile) : Types.UserProfilePublic {
    {
      principal = self.principal;
      username = self.username;
      reputationScore = self.reputationScore;
      tier = self.tier;
      contributionCount = self.contributionCount;
      createdAt = self.createdAt;
    };
  };

  public func incrementReputation(
    users : List.List<Types.UserProfile>,
    principal : Common.UserId,
    amount : Nat,
  ) {
    users.mapInPlace(func(u : Types.UserProfile) : Types.UserProfile {
      if (Principal.equal(u.principal, principal)) {
        u.reputationScore := u.reputationScore + amount;
        u.tier := computeTier(u.reputationScore);
        u.contributionCount := u.contributionCount + 1;
      };
      u
    });
  };

  public func computeTier(score : Nat) : Types.ReputationTier {
    if (score >= 500) { #gold }
    else if (score >= 100) { #silver }
    else { #bronze };
  };

  func generateUsername(p : Principal) : Text {
    let t = p.toText();
    // Take up to 8 chars from the principal text for a short identifier
    let suffix = t.toArray().sliceToArray(0, 8);
    "user-" # Text.fromArray(suffix);
  };
};
