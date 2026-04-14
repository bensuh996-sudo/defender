import DMTypes "../types/direct-messaging";
import Common "../types/common";
import DMLib "../lib/direct-messaging";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

mixin (
  directMessages : List.List<DMTypes.DirectMessage>,
  nextDirectMessageId : { var value : Nat },
) {
  /// Send a direct message to another user
  public shared ({ caller }) func sendDirectMessage(
    recipient : Common.UserId,
    content : Text,
  ) : async DMTypes.DirectMessagePublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous users cannot send messages");
    };
    if (Principal.equal(caller, recipient)) {
      Runtime.trap("Cannot send a message to yourself");
    };
    let msg = DMLib.addDirectMessage(directMessages, nextDirectMessageId, caller, recipient, content);
    DMLib.toPublic(msg);
  };

  /// Get all conversation threads for the caller
  public shared query ({ caller }) func getMyThreads() : async [DMTypes.ThreadSummary] {
    DMLib.getThreads(directMessages, caller);
  };

  /// Get messages in a thread between the caller and another user
  public shared query ({ caller }) func getDirectThreadMessages(
    otherUser : Common.UserId
  ) : async [DMTypes.DirectMessagePublic] {
    DMLib.getThreadMessages(directMessages, caller, otherUser);
  };

  /// Mark a specific direct message as read (caller must be the recipient)
  public shared ({ caller }) func markDirectMessageRead(
    messageId : Common.DirectMessageId
  ) : async () {
    // Verify caller is the recipient of this message
    switch (directMessages.find(func(m : DMTypes.DirectMessage) : Bool = m.id == messageId)) {
      case (?m) {
        if (not Principal.equal(m.recipient, caller)) {
          Runtime.trap("Only the recipient can mark a message as read");
        };
      };
      case null { Runtime.trap("Message not found") };
    };
    DMLib.markDirectMessageRead(directMessages, messageId);
  };

  /// Count unread direct messages for the caller
  public shared query ({ caller }) func getUnreadDirectMessageCount() : async Nat {
    DMLib.getUnreadDirectMessageCount(directMessages, caller);
  };
};
