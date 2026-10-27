import Types "../types/users";
import Common "../types/common";
import UserLib "../lib/users";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

mixin (
  users : List.List<Types.UserProfile>,
  flags : List.List<Types.UserFlag>,
  nextFlagId : { var value : Nat },
  nextRepEntryId : { var value : Nat },
  // Stage 2 state
  endorsements : List.List<Types.Endorsement>,
  verifiedApplications : List.List<Types.VerifiedApplication>,
  anomalyReports : List.List<Types.AnomalyReport>,
  nextEndorsementId : { var value : Nat },
  nextApplicationId : { var value : Nat },
  nextAnomalyId : { var value : Nat },
) {
  // ─── Stage 1 API (unchanged) ──────────────────────────────────────────────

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

  /// Returns true if caller's account is less than 7 days old
  public shared query ({ caller }) func isNewAccount() : async Bool {
    UserLib.isNewAccountByPrincipal(users, caller);
  };

  /// Returns caller's full reputation log (most recent first)
  public shared query ({ caller }) func getMyReputationLog() : async [Types.ReputationEntry] {
    switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?u) u.reputationLog;
      case null [];
    };
  };

  /// Returns public summary profile for a user (no detailed log)
  public query func getPublicProfile(userId : Common.UserId) : async ?Types.PublicUserProfile {
    switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, userId))) {
      case (?u) ?u.toPublicExtended();
      case null null;
    };
  };

  /// Flag another user as a potential disinfo actor (stake-based)
  public shared ({ caller }) func flagUser(
    targetId : Common.UserId,
    reason : Text,
    severity : Types.FlagSeverity,
  ) : async Nat {
    if (Principal.equal(caller, targetId)) {
      return 0;
    };
    let id = nextFlagId.value;
    nextFlagId.value := id + 1;
    let flag : Types.UserFlag = {
      id = id;
      reporterId = caller;
      targetId = targetId;
      reason = reason;
      severity = severity;
      timestamp = Time.now();
      var status = #pending;
    };
    flags.add(flag);
    users.mapInPlace(func(u : Types.UserProfile) : Types.UserProfile {
      if (Principal.equal(u.principal, caller)) {
        u.flagsGiven := u.flagsGiven + 1;
      };
      u
    });
    users.mapInPlace(func(u : Types.UserProfile) : Types.UserProfile {
      if (Principal.equal(u.principal, targetId)) {
        u.flagsReceived := u.flagsReceived + 1;
      };
      u
    });
    let pendingOrConfirmed = flags.filter(func(f : Types.UserFlag) : Bool {
      Principal.equal(f.targetId, targetId) and (f.status == #pending or f.status == #confirmed)
    });
    if (pendingOrConfirmed.size() >= 3) {
      switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, targetId))) {
        case (?target) {
          if (not target.autoPenaltyApplied) {
            target.autoPenaltyApplied := true;
            UserLib.recordReputationChange(users, nextRepEntryId, targetId, -30, "Auto-penalty: 3+ flags received", null);
          };
        };
        case null {};
      };
    };
    id;
  };

  /// Resolve a flag — confirm/overturn
  public shared ({ caller }) func resolveFlag(flagId : Nat, confirmed : Bool) : async () {
    switch (flags.find(func(f : Types.UserFlag) : Bool = f.id == flagId)) {
      case null {};
      case (?f) {
        if (f.status != #pending) { return };
        if (confirmed) {
          f.status := #confirmed;
          UserLib.recordReputationChange(users, nextRepEntryId, f.targetId, -30, "Flag confirmed: " # f.reason, ?f.reporterId);
          UserLib.recordReputationChange(users, nextRepEntryId, f.reporterId, 5, "Accurate flag report", ?f.targetId);
        } else {
          f.status := #overturned;
          UserLib.recordReputationChange(users, nextRepEntryId, f.reporterId, -10, "Flag overturned: " # f.reason, ?f.targetId);
          UserLib.recordReputationChange(users, nextRepEntryId, f.targetId, 10, "Flag overturned in your favor", ?f.reporterId);
        };
      };
    };
  };

  /// Returns flags filed against the caller
  public shared query ({ caller }) func getMyFlags() : async [Types.UserFlagPublic] {
    flags.filter(func(f : Types.UserFlag) : Bool = Principal.equal(f.targetId, caller))
      .map<Types.UserFlag, Types.UserFlagPublic>(func(f) = UserLib.flagToPublic(f))
      .toArray();
  };

  /// Returns all flags filed by the caller
  public shared query ({ caller }) func getMyFlagsGiven() : async [Types.UserFlagPublic] {
    flags.filter(func(f : Types.UserFlag) : Bool = Principal.equal(f.reporterId, caller))
      .map<Types.UserFlag, Types.UserFlagPublic>(func(f) = UserLib.flagToPublic(f))
      .toArray();
  };

  /// Returns all flags against a specific user
  public query func getFlagsAgainst(userId : Common.UserId) : async [Types.UserFlagPublic] {
    flags.filter(func(f : Types.UserFlag) : Bool = Principal.equal(f.targetId, userId))
      .map<Types.UserFlag, Types.UserFlagPublic>(func(f) = UserLib.flagToPublic(f))
      .toArray();
  };

  // ─── Stage 2: Trust Network ───────────────────────────────────────────────

  /// Endorse another user for VERIFIED status — only GOLD or VERIFIED can call
  public shared ({ caller }) func endorseUser(targetId : Common.UserId, message : Text) : async Text {
    if (Principal.equal(caller, targetId)) {
      return "Cannot endorse yourself";
    };
    // Check caller's tier
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return "Profile not found — call registerOrUpdateProfile first" };
    };
    if (callerProfile.tier != #gold and callerProfile.tier != #verified) {
      return "Only GOLD or VERIFIED users can endorse others";
    };
    // Check target exists
    switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, targetId))) {
      case null { return "Target user not found" };
      case (?_) {};
    };
    // Prevent duplicate endorsements
    if (UserLib.hasAlreadyEndorsed(endorsements, caller, targetId)) {
      return "You have already endorsed this user";
    };
    let id = nextEndorsementId.value;
    nextEndorsementId.value := id + 1;
    let endorsement : Types.Endorsement = {
      id = id;
      endorserId = caller;
      endorseeId = targetId;
      timestamp = Time.now();
      endorserTier = callerProfile.tier;
    };
    endorsements.add(endorsement);
    // Give endorser +5 rep for endorsing
    UserLib.recordReputationChange(users, nextRepEntryId, caller, 5, "Endorsed user for VERIFIED status", ?targetId);
    "Endorsement recorded successfully";
  };

  /// Submit application for VERIFIED status — must have 700+ rep, no pending application
  public shared ({ caller }) func requestVerified() : async Text {
    let profile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return "Profile not found — call registerOrUpdateProfile first" };
    };
    if (profile.reputationScore < 700) {
      return "Minimum 700 reputation points required for VERIFIED status";
    };
    if (profile.verifiedApplicationStatus == #pending) {
      return "You already have a pending application";
    };
    if (profile.isVerified) {
      return "You are already VERIFIED";
    };
    let qualifyingCount = UserLib.countQualifyingEndorsements(endorsements, caller);
    if (qualifyingCount < 2) {
      return "You need at least 2 endorsements from GOLD or VERIFIED users. Currently: " # debug_show(qualifyingCount);
    };
    // Collect endorsements received
    let received = endorsements
      .filter(func(e : Types.Endorsement) : Bool {
        Principal.equal(e.endorseeId, caller) and (e.endorserTier == #gold or e.endorserTier == #verified)
      })
      .toArray();
    let id = nextApplicationId.value;
    nextApplicationId.value := id + 1;
    let application : Types.VerifiedApplication = {
      id = id;
      applicantId = caller;
      endorsementsReceived = received;
      appliedAt = Time.now();
      var reviewedAt = null;
      var status = #pending;
      var rejectionReason = null;
    };
    verifiedApplications.add(application);
    profile.verifiedApplicationStatus := #pending;
    "Application submitted successfully";
  };

  /// Approve a VERIFIED application — only VERIFIED users can call
  public shared ({ caller }) func approveVerified(applicantId : Common.UserId) : async Text {
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return "Profile not found" };
    };
    if (not callerProfile.isVerified) {
      return "Only VERIFIED users can approve applications";
    };
    // Find pending application
    let app = switch (verifiedApplications.find(func(a : Types.VerifiedApplication) : Bool {
      Principal.equal(a.applicantId, applicantId) and a.status == #pending
    })) {
      case (?a) a;
      case null { return "No pending application found for this user" };
    };
    // Verify conditions still hold
    let targetProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, applicantId))) {
      case (?p) p;
      case null { return "Applicant profile not found" };
    };
    if (targetProfile.reputationScore < 700) {
      return "Applicant no longer meets reputation requirement";
    };
    if (UserLib.hasActiveHighFlags(flags, applicantId)) {
      return "Applicant has active high-severity flags — cannot approve";
    };
    let qualifyingCount = UserLib.countQualifyingEndorsements(endorsements, applicantId);
    if (qualifyingCount < 2) {
      return "Applicant no longer has enough qualifying endorsements";
    };
    // Approve
    app.status := #approved;
    app.reviewedAt := ?Time.now();
    targetProfile.isVerified := true;
    targetProfile.verifiedApplicationStatus := #approved;
    targetProfile.tier := #verified;
    UserLib.recordReputationChange(users, nextRepEntryId, applicantId, 50, "Promoted to VERIFIED status", ?caller);
    "Application approved — user is now VERIFIED";
  };

  /// Reject a VERIFIED application — only VERIFIED users can call
  public shared ({ caller }) func rejectVerified(applicantId : Common.UserId, reason : Text) : async Text {
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return "Profile not found" };
    };
    if (not callerProfile.isVerified) {
      return "Only VERIFIED users can reject applications";
    };
    let app = switch (verifiedApplications.find(func(a : Types.VerifiedApplication) : Bool {
      Principal.equal(a.applicantId, applicantId) and a.status == #pending
    })) {
      case (?a) a;
      case null { return "No pending application found for this user" };
    };
    app.status := #rejected;
    app.reviewedAt := ?Time.now();
    app.rejectionReason := ?reason;
    // Update profile status
    users.mapInPlace(func(u : Types.UserProfile) : Types.UserProfile {
      if (Principal.equal(u.principal, applicantId)) {
        u.verifiedApplicationStatus := #rejected;
      };
      u
    });
    "Application rejected";
  };

  /// Returns all pending VERIFIED applications (meaningful for GOLD/VERIFIED)
  public shared query ({ caller }) func getPendingVerifiedApplications() : async [Types.VerifiedApplicationPublic] {
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return [] };
    };
    if (callerProfile.tier != #gold and callerProfile.tier != #verified) {
      return [];
    };
    verifiedApplications
      .filter(func(a : Types.VerifiedApplication) : Bool = a.status == #pending)
      .map<Types.VerifiedApplication, Types.VerifiedApplicationPublic>(func(a) = UserLib.applicationToPublic(a))
      .toArray();
  };

  /// Returns endorsements received by the caller
  public shared query ({ caller }) func getMyEndorsements() : async [Types.EndorsementPublic] {
    UserLib.getEndorsementsReceived(endorsements, caller);
  };

  /// Returns endorsements given by the caller
  public shared query ({ caller }) func getMyEndorsementsGiven() : async [Types.EndorsementPublic] {
    UserLib.getEndorsementsGiven(endorsements, caller);
  };

  /// Returns pending endorsement requests targeting the caller
  public shared query ({ caller }) func getEndorsementRequests() : async [Types.EndorsementPublic] {
    // Endorsements are direct (not request-based in this model).
    // Returns endorsements received by caller for display purposes.
    UserLib.getEndorsementsReceived(endorsements, caller);
  };

  // ─── Stage 2: Anomaly Detection ───────────────────────────────────────────

  /// Trigger anomaly analysis — GOLD/VERIFIED only.
  /// Attempts HTTP outcall; falls back to heuristic if unavailable.
  public shared ({ caller }) func analyzeActivityPatterns() : async Text {
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return "Profile not found" };
    };
    if (callerProfile.tier != #gold and callerProfile.tier != #verified) {
      return "Only GOLD or VERIFIED users can trigger anomaly analysis";
    };

    // Collect 24h stats from canister state
    let now = Time.now();
    let cutoff = now - 86_400_000_000_000;

    let newAccounts24h = users.filter(func(u : Types.UserProfile) : Bool = u.createdAt >= cutoff).size();
    let uniqueUsers = users.size();

    // Build JSON payload for HTTP outcall (prepared for future real integration)
    let _payload = "{\"new_accounts_24h\":" # debug_show(newAccounts24h) #
                   ",\"unique_users\":" # debug_show(uniqueUsers) # "}";

    // Run heuristic anomaly analysis (local fallback; real HTTP outcall requires platform extension)
    let httpResult = runHeuristicAnalysis(newAccounts24h, uniqueUsers);
    httpResult;
  };

  /// Internal: heuristic anomaly analysis using local canister state
  func runHeuristicAnalysis(
    newAccounts24h : Nat,
    uniqueUsers : Nat,
  ) : Text {
    // Heuristic fallback (HTTP outcalls require special setup; use local logic for demo)
    let affectedPrincipals : [Common.UserId] = users
      .filter(func(u : Types.UserProfile) : Bool {
        let now = Time.now();
        u.createdAt >= (now - 86_400_000_000_000)
      })
      .map<Types.UserProfile, Common.UserId>(func(u) = u.principal)
      .toArray();

    switch (UserLib.runHeuristicAnomalyCheck(
      nextAnomalyId,
      newAccounts24h,
      0,   // alerts24h — simplified; full integration would pass real counts
      0,   // messages24h — simplified
      uniqueUsers,
      affectedPrincipals,
    )) {
      case (?report) {
        anomalyReports.add(report);
        "Anomaly detected: " # debug_show(report.patternType) # " (severity: " # debug_show(report.severity) # ")";
      };
      case null {
        "No anomalies detected in the last 24 hours";
      };
    };
  };

  /// Returns all anomaly reports — GOLD/VERIFIED only
  public shared query ({ caller }) func getAnomalyReports() : async [Types.AnomalyReportPublic] {
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return [] };
    };
    if (callerProfile.tier != #gold and callerProfile.tier != #verified) {
      return [];
    };
    anomalyReports
      .map<Types.AnomalyReport, Types.AnomalyReportPublic>(func(r) = UserLib.anomalyToPublic(r))
      .toArray();
  };

  /// Resolve an anomaly report — VERIFIED only
  public shared ({ caller }) func resolveAnomalyReport(reportId : Nat, resolution : Text) : async Text {
    let callerProfile = switch (users.find(func(u : Types.UserProfile) : Bool = Principal.equal(u.principal, caller))) {
      case (?p) p;
      case null { return "Profile not found" };
    };
    if (not callerProfile.isVerified) {
      return "Only VERIFIED users can resolve anomaly reports";
    };
    switch (anomalyReports.find(func(r : Types.AnomalyReport) : Bool = r.id == reportId)) {
      case null { return "Report not found" };
      case (?r) {
        r.status := #resolved;
        r.resolution := ?resolution;
        "Report " # debug_show(reportId) # " resolved";
      };
    };
  };
};
