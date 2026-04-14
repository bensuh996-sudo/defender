import Common "common";

module {
  public type ResourceType = { #food; #water; #shelter };
  public type OfferType = { #offer; #request };
  public type ResourceStatus = { #open; #inProgress; #fulfilled };

  public type Resource = {
    id : Common.ResourceId;
    resourceType : ResourceType;
    quantity : Text;
    location : Text;
    description : Text;
    offerType : OfferType;
    var status : ResourceStatus;
    posterPrincipal : Common.UserId;
    posterReputation : Nat;
    timestamp : Common.Timestamp;
  };

  public type ResourcePublic = {
    id : Common.ResourceId;
    resourceType : ResourceType;
    quantity : Text;
    location : Text;
    description : Text;
    offerType : OfferType;
    status : ResourceStatus;
    posterPrincipal : Common.UserId;
    posterReputation : Nat;
    timestamp : Common.Timestamp;
  };

  public type ResponseType = { #interested; #canHelp; #offering; #requesting };

  public type ResourceResponse = {
    id : Common.ResponseId;
    resourceId : Common.ResourceId;
    responderId : Common.UserId;
    responseType : ResponseType;
    message : Text;
    timestamp : Common.Timestamp;
    var isRead : Bool;
  };

  public type ResourceResponsePublic = {
    id : Common.ResponseId;
    resourceId : Common.ResourceId;
    responderId : Common.UserId;
    responseType : ResponseType;
    message : Text;
    timestamp : Common.Timestamp;
    isRead : Bool;
  };
};
