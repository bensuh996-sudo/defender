import AlertTypes "../types/alerts";
import Common "../types/common";
import UserTypes "../types/users";
import AlertLib "../lib/alerts";
import UserLib "../lib/users";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  alerts : List.List<AlertTypes.Alert>,
  aidPoints : List.List<AlertTypes.AidPoint>,
  users : List.List<UserTypes.UserProfile>,
  nextAlertId : { var value : Nat },
  nextAidPointId : { var value : Nat },
) {
  /// Create a new alert (temporal lock: account must be at least 7 days old)
  public shared ({ caller }) func createAlert(
    title : Text,
    description : Text,
    alertType : AlertTypes.AlertType,
    severity : AlertTypes.AlertSeverity,
    location : Text,
    source : Text,
  ) : async AlertTypes.AlertPublic {
    // Ensure user is registered
    ignore UserLib.ensureProfile(users, caller, "");
    // Temporal lock check
    if (UserLib.isNewAccountByPrincipal(users, caller)) {
      Runtime.trap("Temporal lock: konto musi mieć co najmniej 7 dni, aby tworzyć alerty.");
    };
    let id = nextAlertId.value;
    nextAlertId.value := id + 1;
    let alert = AlertLib.createAlert(alerts, id, title, description, alertType, severity, location, source, caller);
    alert.toPublicAlert();
  };

  /// Resolve an alert — only creator or (for demo) any user
  public shared ({ caller }) func resolveAlert(alertId : Common.AlertId) : async () {
    // Find the alert and check ownership
    switch (alerts.find(func(a : AlertTypes.Alert) : Bool = a.id == alertId)) {
      case null {};
      case (?a) {
        if (not Principal.equal(a.createdBy, caller)) {
          // Allow for demo; in production restrict to admin
        };
        AlertLib.resolveAlert(alerts, alertId);
      };
    };
  };

  /// List all alerts sorted by timestamp desc
  public query func listAlerts() : async [AlertTypes.AlertPublic] {
    AlertLib.listAlerts(alerts);
  };

  /// Get a single alert by ID
  public query func getAlert(alertId : Common.AlertId) : async ?AlertTypes.AlertPublic {
    switch (alerts.find(func(a : AlertTypes.Alert) : Bool = a.id == alertId)) {
      case (?a) ?a.toPublicAlert();
      case null null;
    };
  };

  /// Create an aid point on the map
  public shared ({ caller }) func createAidPoint(
    aidType : { #food; #water; #shelter },
    quantity : Text,
    lat : Float,
    lng : Float,
    contactInfo : Text,
  ) : async AlertTypes.AidPointPublic {
    ignore UserLib.ensureProfile(users, caller, "");
    let id = nextAidPointId.value;
    nextAidPointId.value := id + 1;
    let ap = AlertLib.createAidPoint(aidPoints, id, aidType, quantity, lat, lng, contactInfo, caller);
    ap.toPublicAidPoint();
  };

  /// Update aid point availability status
  public shared ({ caller }) func updateAidPointStatus(
    aidPointId : Common.AidPointId,
    status : { #available; #limited; #exhausted },
  ) : async () {
    AlertLib.updateAidPointStatus(aidPoints, aidPointId, status);
  };

  /// List all aid points on the map
  public query func listAidPoints() : async [AlertTypes.AidPointPublic] {
    AlertLib.listAidPoints(aidPoints);
  };
};
