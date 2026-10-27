import Common "types/common";
import NewTypes "types/users";
import List "mo:core/List";

module {
  // Old UserProfile (Stage 1 — no isVerified or verifiedApplicationStatus)
  type OldReputationEntry = {
    id : Nat;
    amount : Int;
    reason : Text;
    timestamp : Common.Timestamp;
    actorPrincipal : ?Common.UserId;
  };

  type OldUserProfile = {
    principal : Common.UserId;
    var username : Text;
    var reputationScore : Int;
    var tier : { #bronze; #silver; #gold };
    var contributionCount : Nat;
    createdAt : Common.Timestamp;
    var reputationLog : [OldReputationEntry];
    var flagsReceived : Nat;
    var flagsGiven : Nat;
    var autoPenaltyApplied : Bool;
  };

  type OldFlagStatus = { #pending; #confirmed; #overturned };
  type OldFlagSeverity = { #low; #medium; #high };

  type OldUserFlag = {
    id : Nat;
    reporterId : Common.UserId;
    targetId : Common.UserId;
    reason : Text;
    severity : OldFlagSeverity;
    timestamp : Common.Timestamp;
    var status : OldFlagStatus;
  };

  type OldActor = {
    users : List.List<OldUserProfile>;
  };

  type NewActor = {
    users : List.List<NewTypes.UserProfile>;
  };

  func migrateReputationEntry(e : OldReputationEntry) : NewTypes.ReputationEntry {
    { e with actorPrincipal = e.actorPrincipal };
  };

  func migrateUser(old : OldUserProfile) : NewTypes.UserProfile {
    {
      principal = old.principal;
      var username = old.username;
      var reputationScore = old.reputationScore;
      var tier = (
        switch (old.tier) {
          case (#bronze) #bronze;
          case (#silver) #silver;
          case (#gold) #gold;
        }
      );
      var contributionCount = old.contributionCount;
      createdAt = old.createdAt;
      var reputationLog = old.reputationLog;
      var flagsReceived = old.flagsReceived;
      var flagsGiven = old.flagsGiven;
      var autoPenaltyApplied = old.autoPenaltyApplied;
      // Stage 2 additions — default values
      var isVerified = false;
      var verifiedApplicationStatus = #none;
    };
  };

  public func run(old : OldActor) : NewActor {
    let users = old.users.map<OldUserProfile, NewTypes.UserProfile>(migrateUser);
    { users };
  };
};
