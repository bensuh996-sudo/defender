import Types "../types/users";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Nat "mo:core/Nat";

module {
  // 7 days in nanoseconds
  let SEVEN_DAYS_NS : Nat = 604_800_000_000_000;

  // Anomaly thresholds
  let ANOMALY_NEW_ACCOUNTS_THRESHOLD : Nat = 5;
  let ANOMALY_ALERTS_PER_ACCOUNT : Nat = 3;
  let ANOMALY_MESSAGES_PER_USER : Nat = 20;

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
          var reputationScore = 50;
          var tier = #bronze;
          var contributionCount = 0;
          createdAt = Time.now();
          var reputationLog = [];
          var flagsReceived = 0;
          var flagsGiven = 0;
          var autoPenaltyApplied = false;
          var isVerified = false;
          var verifiedApplicationStatus = #none;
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

  public func toPublicExtended(self : Types.UserProfile) : Types.PublicUserProfile {
    let now = Time.now();
    let ageNs = now - self.createdAt;
    let ageInDays : Nat = if (ageNs > 0) (ageNs / 86_400_000_000_000).toNat() else 0;
    {
      principal = self.principal;
      username = self.username;
      reputationScore = self.reputationScore;
      tier = self.tier;
      contributionCount = self.contributionCount;
      flagsReceived = self.flagsReceived;
      accountAgeInDays = ageInDays;
      isNewAccount = isNewAccount(self);
      isVerified = self.isVerified;
    };
  };

  public func isNewAccount(profile : Types.UserProfile) : Bool {
    let now = Time.now();
    (now - profile.createdAt) < SEVEN_DAYS_NS.toInt();
  };

  public func isNewAccountByPrincipal(
    users : List.List<Types.UserProfile>,
    principal : Common.UserId,
  ) : Bool {
    switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, principal))) {
      case (?u) isNewAccount(u);
      case null false;
    };
  };

  public func incrementReputation(
    users : List.List<Types.UserProfile>,
    principal : Common.UserId,
    amount : Nat,
  ) {
    users.mapInPlace(func(u : Types.UserProfile) : Types.UserProfile {
      if (Principal.equal(u.principal, principal)) {
        u.reputationScore := u.reputationScore + amount.toInt();
        u.tier := computeTier(u.reputationScore, u.isVerified);
        u.contributionCount := u.contributionCount + 1;
      };
      u
    });
  };

  public func recordReputationChange(
    users : List.List<Types.UserProfile>,
    nextEntryId : { var value : Nat },
    userId : Common.UserId,
    amount : Int,
    reason : Text,
    actor_ : ?Common.UserId,
  ) {
    users.mapInPlace(func(u : Types.UserProfile) : Types.UserProfile {
      if (Principal.equal(u.principal, userId)) {
        let entry : Types.ReputationEntry = {
          id = nextEntryId.value;
          amount = amount;
          reason = reason;
          timestamp = Time.now();
          actorPrincipal = actor_;
        };
        nextEntryId.value := nextEntryId.value + 1;
        // prepend so most recent is first
        u.reputationLog := Array.singleton(entry).concat(u.reputationLog);
        let newScore = u.reputationScore + amount;
        u.reputationScore := newScore;
        u.tier := computeTier(newScore, u.isVerified);
      };
      u
    });
  };

  public func computeTier(score : Int, isVerified : Bool) : Types.ReputationTier {
    if (isVerified) { #verified }
    else if (score >= 500) { #gold }
    else if (score >= 100) { #silver }
    else { #bronze };
  };

  func generateUsername(p : Principal) : Text {
    let t = p.toText();
    let suffix = t.toArray().sliceToArray(0, 8);
    "user-" # Text.fromArray(suffix);
  };

  public func flagToPublic(f : Types.UserFlag) : Types.UserFlagPublic {
    {
      id = f.id;
      reporterId = f.reporterId;
      targetId = f.targetId;
      reason = f.reason;
      severity = f.severity;
      timestamp = f.timestamp;
      status = f.status;
    };
  };

  // Stage 2: helpers

  public func endorsementToPublic(e : Types.Endorsement) : Types.EndorsementPublic {
    {
      id = e.id;
      endorserId = e.endorserId;
      endorseeId = e.endorseeId;
      timestamp = e.timestamp;
      endorserTier = e.endorserTier;
    };
  };

  public func applicationToPublic(a : Types.VerifiedApplication) : Types.VerifiedApplicationPublic {
    {
      id = a.id;
      applicantId = a.applicantId;
      endorsementsCount = a.endorsementsReceived.size();
      appliedAt = a.appliedAt;
      reviewedAt = a.reviewedAt;
      status = a.status;
      rejectionReason = a.rejectionReason;
    };
  };

  public func anomalyToPublic(r : Types.AnomalyReport) : Types.AnomalyReportPublic {
    {
      id = r.id;
      detectedAt = r.detectedAt;
      patternType = r.patternType;
      severity = r.severity;
      affectedPrincipals = r.affectedPrincipals;
      details = r.details;
      status = r.status;
      resolution = r.resolution;
    };
  };

  /// Check if caller has active high-severity flags
  public func hasActiveHighFlags(
    flags : List.List<Types.UserFlag>,
    userId : Common.UserId,
  ) : Bool {
    flags.any(func(f : Types.UserFlag) : Bool {
      Principal.equal(f.targetId, userId) and
      f.severity == #high and
      (f.status == #pending or f.status == #confirmed)
    });
  };

  /// Count endorsements the user has received from GOLD/VERIFIED users
  public func countQualifyingEndorsements(
    endorsements : List.List<Types.Endorsement>,
    userId : Common.UserId,
  ) : Nat {
    endorsements.filter(func(e : Types.Endorsement) : Bool {
      Principal.equal(e.endorseeId, userId) and
      (e.endorserTier == #gold or e.endorserTier == #verified)
    }).size();
  };

  /// Check if a user already endorsed another
  public func hasAlreadyEndorsed(
    endorsements : List.List<Types.Endorsement>,
    endorserId : Common.UserId,
    endorseeId : Common.UserId,
  ) : Bool {
    endorsements.any(func(e : Types.Endorsement) : Bool {
      Principal.equal(e.endorserId, endorserId) and Principal.equal(e.endorseeId, endorseeId)
    });
  };

  /// Get all endorsements received by a user
  public func getEndorsementsReceived(
    endorsements : List.List<Types.Endorsement>,
    userId : Common.UserId,
  ) : [Types.EndorsementPublic] {
    endorsements
      .filter(func(e : Types.Endorsement) : Bool = Principal.equal(e.endorseeId, userId))
      .map<Types.Endorsement, Types.EndorsementPublic>(func(e) = endorsementToPublic(e))
      .toArray();
  };

  /// Get all endorsements given by a user
  public func getEndorsementsGiven(
    endorsements : List.List<Types.Endorsement>,
    userId : Common.UserId,
  ) : [Types.EndorsementPublic] {
    endorsements
      .filter(func(e : Types.Endorsement) : Bool = Principal.equal(e.endorserId, userId))
      .map<Types.Endorsement, Types.EndorsementPublic>(func(e) = endorsementToPublic(e))
      .toArray();
  };

  /// Run local heuristic anomaly analysis on recent activity stats
  /// Returns an optional AnomalyReport if anomaly detected
  public func runHeuristicAnomalyCheck(
    nextAnomalyId : { var value : Nat },
    newAccounts24h : Nat,
    alerts24h : Nat,
    messages24h : Nat,
    uniqueUsers : Nat,
    affectedPrincipals : [Common.UserId],
  ) : ?Types.AnomalyReport {
    let avgAlertsPerAccount : Nat = if (uniqueUsers > 0) alerts24h / uniqueUsers else 0;
    let avgMessagesPerUser : Nat = if (uniqueUsers > 0) messages24h / uniqueUsers else 0;

    if (newAccounts24h > ANOMALY_NEW_ACCOUNTS_THRESHOLD and avgAlertsPerAccount > ANOMALY_ALERTS_PER_ACCOUNT) {
      let id = nextAnomalyId.value;
      nextAnomalyId.value := id + 1;
      let report : Types.AnomalyReport = {
        id = id;
        detectedAt = Time.now();
        patternType = #simultaneousActivation;
        severity = #high;
        affectedPrincipals = affectedPrincipals;
        details = "Wykryto " # newAccounts24h.toText() # " nowych kont w ciągu 24h ze średnią " # avgAlertsPerAccount.toText() # " alertami/konto";
        var status = #open;
        var resolution = null;
      };
      return ?report;
    };

    if (avgMessagesPerUser > ANOMALY_MESSAGES_PER_USER) {
      let id = nextAnomalyId.value;
      nextAnomalyId.value := id + 1;
      let report : Types.AnomalyReport = {
        id = id;
        detectedAt = Time.now();
        patternType = #massSubmission;
        severity = #medium;
        affectedPrincipals = affectedPrincipals;
        details = "Wykryto masowe wysyłanie wiadomości: średnio " # avgMessagesPerUser.toText() # " wiadomości/użytkownik w ciągu 24h";
        var status = #open;
        var resolution = null;
      };
      return ?report;
    };

    null;
  };
};
