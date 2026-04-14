import Common "common";

module {
  /// Internal mutable type for direct messages (stored in List)
  public type DirectMessage = {
    id : Common.DirectMessageId;
    sender : Common.UserId;
    recipient : Common.UserId;
    content : Text;
    timestamp : Common.Timestamp;
    var isRead : Bool;
  };

  /// Immutable public type for API boundary (shared)
  public type DirectMessagePublic = {
    id : Common.DirectMessageId;
    sender : Common.UserId;
    recipient : Common.UserId;
    content : Text;
    timestamp : Common.Timestamp;
    isRead : Bool;
  };

  /// Summary of a conversation thread with another user
  public type ThreadSummary = {
    otherUser : Common.UserId;
    lastMessage : Text;
    lastTimestamp : Common.Timestamp;
    unreadCount : Nat;
  };
};
