import Common "common";

module {
  public type ReputationTier = { #bronze; #silver; #gold; #verified };

  public type ReputationEntry = {
    id : Nat;
    amount : Int;
    reason : Text;
    timestamp : Common.Timestamp;
    actorPrincipal : ?Common.UserId;
  };

  public type FlagSeverity = { #low; #medium; #high };
  public type FlagStatus = { #pending; #confirmed; #overturned };

  public type UserFlag = {
    id : Nat;
    reporterId : Common.UserId;
    targetId : Common.UserId;
    reason : Text;
    severity : FlagSeverity;
    timestamp : Common.Timestamp;
    var status : FlagStatus;
  };

  // Stage 2: Endorsement types
  public type EndorsementRequest = {
    id : Nat;
    fromPrincipal : Common.UserId;
    toPrincipal : Common.UserId;
    message : Text;
    timestamp : Common.Timestamp;
    var status : { #pending; #accepted; #rejected };
  };

  public type Endorsement = {
    id : Nat;
    endorserId : Common.UserId;
    endorseeId : Common.UserId;
    timestamp : Common.Timestamp;
    endorserTier : ReputationTier;
  };

  public type VerifiedApplication = {
    id : Nat;
    applicantId : Common.UserId;
    endorsementsReceived : [Endorsement];
    appliedAt : Common.Timestamp;
    var reviewedAt : ?Common.Timestamp;
    var status : { #pending; #approved; #rejected };
    var rejectionReason : ?Text;
  };

  // Stage 2: Anomaly detection types
  public type AnomalyPattern = {
    #massSubmission;
    #identicalContent;
    #simultaneousActivation;
    #coordinatedAttack;
  };

  public type AnomalySeverity = { #low; #medium; #high; #critical };

  public type AnomalyReport = {
    id : Nat;
    detectedAt : Common.Timestamp;
    patternType : AnomalyPattern;
    severity : AnomalySeverity;
    affectedPrincipals : [Common.UserId];
    details : Text;
    var status : { #open; #investigating; #resolved };
    var resolution : ?Text;
  };

  public type UserProfile = {
    principal : Common.UserId;
    var username : Text;
    var reputationScore : Int;
    var tier : ReputationTier;
    var contributionCount : Nat;
    createdAt : Common.Timestamp;
    var reputationLog : [ReputationEntry];
    var flagsReceived : Nat;
    var flagsGiven : Nat;
    var autoPenaltyApplied : Bool;
    // Stage 2 additions
    var isVerified : Bool;
    var verifiedApplicationStatus : { #none; #pending; #approved; #rejected };
  };

  public type UserProfilePublic = {
    principal : Common.UserId;
    username : Text;
    reputationScore : Int;
    tier : ReputationTier;
    contributionCount : Nat;
    createdAt : Common.Timestamp;
  };

  public type PublicUserProfile = {
    principal : Common.UserId;
    username : Text;
    reputationScore : Int;
    tier : ReputationTier;
    contributionCount : Nat;
    flagsReceived : Nat;
    accountAgeInDays : Nat;
    isNewAccount : Bool;
    isVerified : Bool;
  };

  public type UserFlagPublic = {
    id : Nat;
    reporterId : Common.UserId;
    targetId : Common.UserId;
    reason : Text;
    severity : FlagSeverity;
    timestamp : Common.Timestamp;
    status : FlagStatus;
  };

  // Stage 2: Public views (no mutable fields)
  public type EndorsementPublic = {
    id : Nat;
    endorserId : Common.UserId;
    endorseeId : Common.UserId;
    timestamp : Common.Timestamp;
    endorserTier : ReputationTier;
  };

  public type VerifiedApplicationPublic = {
    id : Nat;
    applicantId : Common.UserId;
    endorsementsCount : Nat;
    appliedAt : Common.Timestamp;
    reviewedAt : ?Common.Timestamp;
    status : { #pending; #approved; #rejected };
    rejectionReason : ?Text;
  };

  public type AnomalyReportPublic = {
    id : Nat;
    detectedAt : Common.Timestamp;
    patternType : AnomalyPattern;
    severity : AnomalySeverity;
    affectedPrincipals : [Common.UserId];
    details : Text;
    status : { #open; #investigating; #resolved };
    resolution : ?Text;
  };
};
