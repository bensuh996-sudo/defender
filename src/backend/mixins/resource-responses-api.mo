import ResTypes "../types/resources";
import AlertTypes "../types/alerts";
import Common "../types/common";
import UserTypes "../types/users";
import RespLib "../lib/resource-responses";
import AlertLib "../lib/alerts";
import UserLib "../lib/users";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import EmailClient "mo:caffeineai-email/emailClient";

mixin (
  resources : List.List<ResTypes.Resource>,
  resourceResponses : List.List<ResTypes.ResourceResponse>,
  users : List.List<UserTypes.UserProfile>,
  alerts : List.List<AlertTypes.Alert>,
  nextResponseId : { var value : Nat },
  nextAlertId : { var value : Nat },
) {
  /// Respond to a resource offer or request.
  /// Caller cannot respond to their own resource.
  /// Automatically creates a notification alert for the poster and sends an email notification.
  public shared ({ caller }) func respondToResource(
    resourceId : Common.ResourceId,
    responseType : ResTypes.ResponseType,
    message : Text,
  ) : async ResTypes.ResourceResponsePublic {
    // Find the resource
    let resource = switch (resources.find(func(r : ResTypes.Resource) : Bool = r.id == resourceId)) {
      case (?r) r;
      case null Runtime.trap("Resource not found");
    };
    // Prevent self-response
    if (Principal.equal(caller, resource.posterPrincipal)) {
      Runtime.trap("Cannot respond to your own resource");
    };
    // Ensure caller has a profile
    ignore UserLib.ensureProfile(users, caller, "");
    // Create the response
    let resp = RespLib.createResponse(resourceResponses, nextResponseId, resourceId, caller, responseType, message);
    // Create a notification alert for the poster
    let responseTypeText = switch (responseType) {
      case (#interested) "zainteresowany/a";
      case (#canHelp) "może pomóc";
      case (#offering) "oferuje zasób";
      case (#requesting) "prosi o zasób";
    };
    let alertDesc = "Użytkownik " # caller.toText() # " zareagował na Twój zasób: " # responseTypeText # ". Wiadomość: " # message;
    let alertId = nextAlertId.value;
    nextAlertId.value := alertId + 1;
    ignore AlertLib.createAlert(alerts, alertId, "Nowa reakcja na Twój zasób", alertDesc, #info, #low, "", "system", caller);
    // Send email notification to platform (resource poster identified by principal)
    let posterText = resource.posterPrincipal.toText();
    let emailSubject = "Ktoś zareagował na Twoje ogłoszenie";
    let emailBody = "<h2>Nowa reakcja na ogłoszenie w platformie Defender</h2>"
      # "<p><strong>Ogłoszenie:</strong> " # resource.description # "</p>"
      # "<p><strong>Typ zasobu:</strong> " # resource.quantity # " (" # resource.location # ")</p>"
      # "<p><strong>Autor ogłoszenia:</strong> " # posterText # "</p>"
      # "<p><strong>Reagujący użytkownik:</strong> " # caller.toText() # "</p>"
      # "<p><strong>Typ reakcji:</strong> " # responseTypeText # "</p>"
      # "<p><strong>Wiadomość:</strong> " # message # "</p>"
      # "<hr/><p><em>Platforma Defender – Zdecentralizowana platforma zarządzania kryzysowego</em></p>";
    ignore EmailClient.sendServiceEmail(
      "noreply",
      ["notifications@defender.app"],
      emailSubject,
      emailBody,
    );
    RespLib.toPublic(resp);
  };

  /// List all responses for a specific resource
  public query func listResourceResponses(resourceId : Common.ResourceId) : async [ResTypes.ResourceResponsePublic] {
    RespLib.listResponsesForResource(resourceResponses, resourceId);
  };

  /// Get all responses to MY posted resources (caller = poster)
  public shared query ({ caller }) func getMyResourceNotifications() : async [ResTypes.ResourceResponsePublic] {
    RespLib.listResponsesForUser(resourceResponses, caller, resources);
  };

  /// Count unread notification responses for the caller
  public shared query ({ caller }) func getUnreadNotificationCount() : async Nat {
    RespLib.countUnreadForUser(resourceResponses, caller, resources);
  };

  /// Mark a specific response notification as read
  public shared ({ caller }) func markNotificationRead(responseId : Common.ResponseId) : async () {
    RespLib.markResponseRead(resourceResponses, responseId);
  };
};
