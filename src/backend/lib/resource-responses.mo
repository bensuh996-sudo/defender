import Types "../types/resources";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public func createResponse(
    responses : List.List<Types.ResourceResponse>,
    nextId : { var value : Nat },
    resourceId : Common.ResourceId,
    responderId : Common.UserId,
    responseType : Types.ResponseType,
    message : Text,
  ) : Types.ResourceResponse {
    let id = nextId.value;
    nextId.value := id + 1;
    let resp : Types.ResourceResponse = {
      id;
      resourceId;
      responderId;
      responseType;
      message;
      timestamp = Time.now();
      var isRead = false;
    };
    responses.add(resp);
    resp;
  };

  public func listResponsesForResource(
    responses : List.List<Types.ResourceResponse>,
    resourceId : Common.ResourceId,
  ) : [Types.ResourceResponsePublic] {
    responses
      .filter(func(r : Types.ResourceResponse) : Bool = r.resourceId == resourceId)
      .toArray()
      .map(func(r : Types.ResourceResponse) : Types.ResourceResponsePublic = toPublic(r));
  };

  public func listResponsesForUser(
    responses : List.List<Types.ResourceResponse>,
    userId : Common.UserId,
    userResources : List.List<Types.Resource>,
  ) : [Types.ResourceResponsePublic] {
    // responses on resources where posterPrincipal == userId
    let userResourceIds = userResources
      .filter(func(r : Types.Resource) : Bool = Principal.equal(r.posterPrincipal, userId))
      .toArray()
      .map(func(r : Types.Resource) : Common.ResourceId = r.id);
    responses
      .filter(func(resp : Types.ResourceResponse) : Bool {
        userResourceIds.find(func(rid : Common.ResourceId) : Bool = rid == resp.resourceId) != null
      })
      .toArray()
      .map(func(r : Types.ResourceResponse) : Types.ResourceResponsePublic = toPublic(r));
  };

  public func markResponseRead(
    responses : List.List<Types.ResourceResponse>,
    responseId : Common.ResponseId,
  ) {
    responses.mapInPlace(func(r : Types.ResourceResponse) : Types.ResourceResponse {
      if (r.id == responseId) { r.isRead := true };
      r
    });
  };

  public func countUnreadForUser(
    responses : List.List<Types.ResourceResponse>,
    userId : Common.UserId,
    userResources : List.List<Types.Resource>,
  ) : Nat {
    let userResourceIds = userResources
      .filter(func(r : Types.Resource) : Bool = Principal.equal(r.posterPrincipal, userId))
      .toArray()
      .map(func(r : Types.Resource) : Common.ResourceId = r.id);
    responses.foldLeft(
      0,
      func(acc : Nat, resp : Types.ResourceResponse) : Nat {
        let onMyResource = userResourceIds.find(func(rid : Common.ResourceId) : Bool = rid == resp.resourceId) != null;
        if (onMyResource and not resp.isRead) { acc + 1 } else { acc };
      },
    );
  };

  public func toPublic(r : Types.ResourceResponse) : Types.ResourceResponsePublic {
    {
      id = r.id;
      resourceId = r.resourceId;
      responderId = r.responderId;
      responseType = r.responseType;
      message = r.message;
      timestamp = r.timestamp;
      isRead = r.isRead;
    };
  };
};
