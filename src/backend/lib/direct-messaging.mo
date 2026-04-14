import Types "../types/direct-messaging";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  /// Send a direct message from sender to recipient
  public func addDirectMessage(
    messages : List.List<Types.DirectMessage>,
    nextId : { var value : Nat },
    sender : Common.UserId,
    recipient : Common.UserId,
    content : Text,
  ) : Types.DirectMessage {
    let id = nextId.value;
    nextId.value := id + 1;
    let msg : Types.DirectMessage = {
      id;
      sender;
      recipient;
      content;
      timestamp = Time.now();
      var isRead = false;
    };
    messages.add(msg);
    msg;
  };

  /// Get all messages in a thread between two users (ordered by id ascending)
  public func getThreadMessages(
    messages : List.List<Types.DirectMessage>,
    userA : Common.UserId,
    userB : Common.UserId,
  ) : [Types.DirectMessagePublic] {
    messages
      .filter(func(m : Types.DirectMessage) : Bool {
        (Principal.equal(m.sender, userA) and Principal.equal(m.recipient, userB)) or
        (Principal.equal(m.sender, userB) and Principal.equal(m.recipient, userA))
      })
      .toArray()
      .map(func(m : Types.DirectMessage) : Types.DirectMessagePublic = toPublic(m));
  };

  /// Get all unique conversation threads for a user, with thread summaries
  public func getThreads(
    messages : List.List<Types.DirectMessage>,
    userId : Common.UserId,
  ) : [Types.ThreadSummary] {
    // Collect all messages involving userId
    let involved = messages.filter(func(m : Types.DirectMessage) : Bool {
      Principal.equal(m.sender, userId) or Principal.equal(m.recipient, userId)
    });

    // Build a map of otherUser → latest message by iterating in order
    // We use a List to collect unique threads
    var seenArr : [Common.UserId] = [];
    var summaries : [Types.ThreadSummary] = [];

    involved.forEach(func(m : Types.DirectMessage) {
      let other = if (Principal.equal(m.sender, userId)) m.recipient else m.sender;
      // Check if already seen this other user
      let alreadySeen = seenArr.find(func(p : Common.UserId) : Bool = Principal.equal(p, other)) != null;
      if (not alreadySeen) {
        seenArr := seenArr.concat([other]);
      };
    });

    // For each unique contact, build thread summary
    summaries := seenArr.map<Common.UserId, Types.ThreadSummary>(func(other) {
      // Get messages with this contact
      let thread = involved.filter(func(m : Types.DirectMessage) : Bool {
        Principal.equal(m.sender, other) or Principal.equal(m.recipient, other)
      }).toArray();
      // Latest message (highest id = last in list since we always add at end)
      let last = thread[thread.size() - 1];
      // Count unread messages sent by other to userId
      let unread = thread.foldLeft(
        0,
        func(acc : Nat, msg : Types.DirectMessage) : Nat {
          if (Principal.equal(msg.sender, other) and not msg.isRead) { acc + 1 } else { acc };
        },
      );
      {
        otherUser = other;
        lastMessage = last.content;
        lastTimestamp = last.timestamp;
        unreadCount = unread;
      };
    });

    summaries;
  };

  /// Mark a direct message as read (only recipient should call this)
  public func markDirectMessageRead(
    messages : List.List<Types.DirectMessage>,
    messageId : Common.DirectMessageId,
  ) {
    messages.mapInPlace(func(m : Types.DirectMessage) : Types.DirectMessage {
      if (m.id == messageId) { m.isRead := true };
      m
    });
  };

  /// Count unread direct messages for a recipient
  public func getUnreadDirectMessageCount(
    messages : List.List<Types.DirectMessage>,
    recipient : Common.UserId,
  ) : Nat {
    messages.foldLeft(
      0,
      func(acc : Nat, m : Types.DirectMessage) : Nat {
        if (Principal.equal(m.recipient, recipient) and not m.isRead) { acc + 1 } else { acc };
      },
    );
  };

  public func toPublic(m : Types.DirectMessage) : Types.DirectMessagePublic {
    {
      id = m.id;
      sender = m.sender;
      recipient = m.recipient;
      content = m.content;
      timestamp = m.timestamp;
      isRead = m.isRead;
    };
  };
};
