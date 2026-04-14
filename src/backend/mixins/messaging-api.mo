import Types "../types/messaging";
import Common "../types/common";
import MsgLib "../lib/messaging";
import List "mo:core/List";

mixin (
  channels : List.List<Types.Channel>,
  messages : List.List<Types.Message>,
  nextChannelId : { var value : Nat },
  nextMessageId : { var value : Nat },
) {
  /// Create a new channel
  public shared ({ caller }) func createChannel(
    name : Text,
    description : Text,
    channelType : Types.ChannelType,
  ) : async Types.Channel {
    let id = nextChannelId.value;
    nextChannelId.value := id + 1;
    MsgLib.createChannel(channels, id, name, description, channelType, caller);
  };

  /// List all channels
  public query func listChannels() : async [Types.Channel] {
    MsgLib.listChannels(channels);
  };

  /// Send a message to a channel; auto-moderate if harmful keywords detected
  public shared ({ caller }) func sendMessage(
    channelId : Common.ChannelId,
    content : Text,
  ) : async Types.MessagePublic {
    let id = nextMessageId.value;
    nextMessageId.value := id + 1;
    let msg = MsgLib.sendMessage(messages, id, channelId, caller, content);
    msg.toPublicMessage();
  };

  /// Get paginated message history for a channel
  public query func getMessages(
    channelId : Common.ChannelId,
    offset : Nat,
    limit : Nat,
  ) : async [Types.MessagePublic] {
    MsgLib.getMessages(messages, channelId, offset, limit);
  };

  /// Flag a message as moderated
  public shared ({ caller }) func moderateMessage(messageId : Common.MessageId) : async () {
    MsgLib.moderateMessage(messages, messageId);
  };
};
