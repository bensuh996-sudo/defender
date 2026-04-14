import Types "../types/messaging";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";

module {
  // Harmful keyword list for basic content moderation
  let harmfulKeywords : [Text] = [
    "bomb", "kill", "murder", "attack", "weapon", "explosive",
    "hate", "terror", "propaganda",
  ];

  public func createChannel(
    channels : List.List<Types.Channel>,
    nextId : Nat,
    name : Text,
    description : Text,
    channelType : Types.ChannelType,
    createdBy : Common.UserId,
  ) : Types.Channel {
    let ch : Types.Channel = {
      id = nextId;
      name;
      description;
      channelType;
      createdAt = Time.now();
      createdBy;
    };
    channels.add(ch);
    ch;
  };

  public func listChannels(channels : List.List<Types.Channel>) : [Types.Channel] {
    channels.toArray();
  };

  public func sendMessage(
    messages : List.List<Types.Message>,
    nextId : Nat,
    channelId : Common.ChannelId,
    senderId : Common.UserId,
    content : Text,
  ) : Types.Message {
    let flagged = isHarmful(content);
    let msg : Types.Message = {
      id = nextId;
      channelId;
      senderId;
      content;
      timestamp = Time.now();
      var isModerated = flagged;
    };
    messages.add(msg);
    msg;
  };

  public func getMessages(
    messages : List.List<Types.Message>,
    channelId : Common.ChannelId,
    offset : Nat,
    limit : Nat,
  ) : [Types.MessagePublic] {
    let filtered = messages.filter(func(m : Types.Message) : Bool = m.channelId == channelId);
    let arr = filtered.toArray();
    let size = arr.size();
    if (offset >= size) { return [] };
    let end = if (offset + limit > size) size else offset + limit;
    arr.sliceToArray(offset, end).map<Types.Message, Types.MessagePublic>(toPublicMessage);
  };

  public func moderateMessage(
    messages : List.List<Types.Message>,
    messageId : Common.MessageId,
  ) {
    messages.mapInPlace(func(m : Types.Message) : Types.Message {
      if (m.id == messageId) { m.isModerated := true };
      m
    });
  };

  public func toPublicMessage(self : Types.Message) : Types.MessagePublic {
    {
      id = self.id;
      channelId = self.channelId;
      senderId = self.senderId;
      content = self.content;
      timestamp = self.timestamp;
      isModerated = self.isModerated;
    };
  };

  func isHarmful(content : Text) : Bool {
    let lower = content.toLower();
    for (kw in harmfulKeywords.values()) {
      if (lower.contains(#text kw)) { return true };
    };
    false;
  };
};
