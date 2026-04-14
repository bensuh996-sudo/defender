import Types "../types/alerts";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {
  public func createAlert(
    alerts : List.List<Types.Alert>,
    nextId : Nat,
    title : Text,
    description : Text,
    alertType : Types.AlertType,
    severity : Types.AlertSeverity,
    location : Text,
    source : Text,
    createdBy : Common.UserId,
  ) : Types.Alert {
    let alert : Types.Alert = {
      id = nextId;
      title;
      description;
      alertType;
      severity;
      location;
      timestamp = Time.now();
      source;
      var status = #active;
      createdBy;
    };
    alerts.add(alert);
    alert;
  };

  public func resolveAlert(
    alerts : List.List<Types.Alert>,
    alertId : Common.AlertId,
  ) {
    alerts.mapInPlace(func(a : Types.Alert) : Types.Alert {
      if (a.id == alertId) { a.status := #resolved };
      a
    });
  };

  public func listAlerts(alerts : List.List<Types.Alert>) : [Types.AlertPublic] {
    let arr = alerts.toArray().map(toPublicAlert);
    // sort descending by timestamp
    arr.sort(func(a : Types.AlertPublic, b : Types.AlertPublic) : {#less; #equal; #greater} {
      Int.compare(b.timestamp, a.timestamp)
    });
  };

  public func toPublicAlert(self : Types.Alert) : Types.AlertPublic {
    {
      id = self.id;
      title = self.title;
      description = self.description;
      alertType = self.alertType;
      severity = self.severity;
      location = self.location;
      timestamp = self.timestamp;
      source = self.source;
      status = self.status;
      createdBy = self.createdBy;
    };
  };

  public func createAidPoint(
    aidPoints : List.List<Types.AidPoint>,
    nextId : Nat,
    aidType : { #food; #water; #shelter },
    quantity : Text,
    lat : Float,
    lng : Float,
    contactInfo : Text,
    createdBy : Common.UserId,
  ) : Types.AidPoint {
    let ap : Types.AidPoint = {
      id = nextId;
      aidType;
      quantity;
      lat;
      lng;
      var status = #available;
      contactInfo;
      createdBy;
      timestamp = Time.now();
    };
    aidPoints.add(ap);
    ap;
  };

  public func updateAidPointStatus(
    aidPoints : List.List<Types.AidPoint>,
    aidPointId : Common.AidPointId,
    status : { #available; #limited; #exhausted },
  ) {
    aidPoints.mapInPlace(func(ap : Types.AidPoint) : Types.AidPoint {
      if (ap.id == aidPointId) { ap.status := status };
      ap
    });
  };

  public func listAidPoints(aidPoints : List.List<Types.AidPoint>) : [Types.AidPointPublic] {
    aidPoints.toArray().map<Types.AidPoint, Types.AidPointPublic>(toPublicAidPoint);
  };

  public func toPublicAidPoint(self : Types.AidPoint) : Types.AidPointPublic {
    {
      id = self.id;
      aidType = self.aidType;
      quantity = self.quantity;
      lat = self.lat;
      lng = self.lng;
      status = self.status;
      contactInfo = self.contactInfo;
      createdBy = self.createdBy;
      timestamp = self.timestamp;
    };
  };
};
