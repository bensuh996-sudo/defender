import Common "common";

module {
  public type InfoPostStatus = { #pending; #verified; #disputed };

  public type InfoPost = {
    id : Common.InfoPostId;
    title : Text;
    content : Text;
    source : Text;
    var status : InfoPostStatus;
    var aiTrustScore : Nat;
    var upvotes : Nat;
    var downvotes : Nat;
    authorPrincipal : Common.UserId;
    timestamp : Common.Timestamp;
  };

  public type InfoPostPublic = {
    id : Common.InfoPostId;
    title : Text;
    content : Text;
    source : Text;
    status : InfoPostStatus;
    aiTrustScore : Nat;
    upvotes : Nat;
    downvotes : Nat;
    authorPrincipal : Common.UserId;
    timestamp : Common.Timestamp;
  };
};
