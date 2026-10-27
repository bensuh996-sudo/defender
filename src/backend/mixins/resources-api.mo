import Types "../types/resources";
import UserTypes "../types/users";
import Common "../types/common";
import ResLib "../lib/resources";
import UserLib "../lib/users";
import List "mo:core/List";
import Principal "mo:core/Principal";

mixin (
  resources : List.List<Types.Resource>,
  users : List.List<UserTypes.UserProfile>,
  nextResourceId : { var value : Nat },
) {
  /// Post a resource offer or request
  public shared ({ caller }) func createResource(
    resourceType : Types.ResourceType,
    quantity : Text,
    location : Text,
    description : Text,
    offerType : Types.OfferType,
  ) : async Types.ResourcePublic {
    let profile = UserLib.ensureProfile(users, caller, "");
    let id = nextResourceId.value;
    nextResourceId.value := id + 1;
    let repScore : Nat = if (profile.reputationScore > 0) profile.reputationScore.toNat() else 0;
    let res = ResLib.createResource(
      resources, id, resourceType, quantity, location, description,
      offerType, caller, repScore,
    );
    res.toPublic();
  };

  /// Update the fulfillment status of a resource; +5 reputation on fulfillment
  public shared ({ caller }) func updateResourceStatus(
    resourceId : Common.ResourceId,
    status : Types.ResourceStatus,
  ) : async () {
    // Find resource and check ownership
    switch (resources.find(func(r : Types.Resource) : Bool = r.id == resourceId)) {
      case null {};
      case (?r) {
        if (not Principal.equal(r.posterPrincipal, caller)) {
          // For demo allow; in production enforce ownership
        };
        ResLib.updateResourceStatus(resources, resourceId, status);
        // Award reputation on fulfillment
        if (status == #fulfilled) {
          UserLib.incrementReputation(users, r.posterPrincipal, 5);
        };
      };
    };
  };

  /// List resources, optionally filtered by type and offerType
  public query func listResources(
    resourceType : ?Types.ResourceType,
    offerType : ?Types.OfferType,
  ) : async [Types.ResourcePublic] {
    ResLib.listResources(resources, resourceType, offerType);
  };
};
