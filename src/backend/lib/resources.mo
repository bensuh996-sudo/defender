import Types "../types/resources";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {
  public func createResource(
    resources : List.List<Types.Resource>,
    nextId : Nat,
    resourceType : Types.ResourceType,
    quantity : Text,
    location : Text,
    description : Text,
    offerType : Types.OfferType,
    posterPrincipal : Common.UserId,
    posterReputation : Nat,
  ) : Types.Resource {
    let res : Types.Resource = {
      id = nextId;
      resourceType;
      quantity;
      location;
      description;
      offerType;
      var status = #open;
      posterPrincipal;
      posterReputation;
      timestamp = Time.now();
    };
    resources.add(res);
    res;
  };

  public func updateResourceStatus(
    resources : List.List<Types.Resource>,
    resourceId : Common.ResourceId,
    status : Types.ResourceStatus,
  ) {
    resources.mapInPlace(func(r : Types.Resource) : Types.Resource {
      if (r.id == resourceId) { r.status := status };
      r
    });
  };

  public func listResources(
    resources : List.List<Types.Resource>,
    resourceType : ?Types.ResourceType,
    offerType : ?Types.OfferType,
  ) : [Types.ResourcePublic] {
    let filtered = resources.filter(func(r : Types.Resource) : Bool {
      let matchesType = switch (resourceType) {
        case null true;
        case (?rt) (switch (rt, r.resourceType) {
          case (#food, #food) true;
          case (#water, #water) true;
          case (#shelter, #shelter) true;
          case _ false;
        });
      };
      let matchesOffer = switch (offerType) {
        case null true;
        case (?ot) (switch (ot, r.offerType) {
          case (#offer, #offer) true;
          case (#request, #request) true;
          case _ false;
        });
      };
      matchesType and matchesOffer
    });
    let arr = filtered.toArray().map(toPublic);
    arr.sort(func(a : Types.ResourcePublic, b : Types.ResourcePublic) : {#less; #equal; #greater} {
      Int.compare(b.timestamp, a.timestamp)
    });
  };

  public func toPublic(self : Types.Resource) : Types.ResourcePublic {
    {
      id = self.id;
      resourceType = self.resourceType;
      quantity = self.quantity;
      location = self.location;
      description = self.description;
      offerType = self.offerType;
      status = self.status;
      posterPrincipal = self.posterPrincipal;
      posterReputation = self.posterReputation;
      timestamp = self.timestamp;
    };
  };
};
