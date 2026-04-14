import Common "common";

module {
  public type ReputationTier = { #bronze; #silver; #gold };

  public type UserProfile = {
    principal : Common.UserId;
    var username : Text;
    var reputationScore : Nat;
    var tier : ReputationTier;
    var contributionCount : Nat;
    createdAt : Common.Timestamp;
  };

  public type UserProfilePublic = {
    principal : Common.UserId;
    username : Text;
    reputationScore : Nat;
    tier : ReputationTier;
    contributionCount : Nat;
    createdAt : Common.Timestamp;
  };
};
