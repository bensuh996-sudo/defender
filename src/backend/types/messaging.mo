import Common "common";

module {
  public type ChannelType = { #public_; #restricted };

  public type Channel = {
    id : Common.ChannelId;
    name : Text;
    description : Text;
    channelType : ChannelType;
    createdAt : Common.Timestamp;
    createdBy : Common.UserId;
  };

  public type Message = {
    id : Common.MessageId;
    channelId : Common.ChannelId;
    senderId : Common.UserId;
    content : Text;
    timestamp : Common.Timestamp;
    var isModerated : Bool;
  };

  public type MessagePublic = {
    id : Common.MessageId;
    channelId : Common.ChannelId;
    senderId : Common.UserId;
    content : Text;
    timestamp : Common.Timestamp;
    isModerated : Bool;
  };
};
