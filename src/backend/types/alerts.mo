import Common "common";

module {
  public type AlertType = { #threat; #food; #water; #shelter; #medical; #info };
  public type AlertSeverity = { #critical; #high; #medium; #low };
  public type AlertStatus = { #active; #resolved };

  public type Alert = {
    id : Common.AlertId;
    title : Text;
    description : Text;
    alertType : AlertType;
    severity : AlertSeverity;
    location : Text;
    timestamp : Common.Timestamp;
    source : Text;
    var status : AlertStatus;
    createdBy : Common.UserId;
  };

  public type AlertPublic = {
    id : Common.AlertId;
    title : Text;
    description : Text;
    alertType : AlertType;
    severity : AlertSeverity;
    location : Text;
    timestamp : Common.Timestamp;
    source : Text;
    status : AlertStatus;
    createdBy : Common.UserId;
  };

  public type AidPoint = {
    id : Common.AidPointId;
    aidType : { #food; #water; #shelter };
    quantity : Text;
    lat : Float;
    lng : Float;
    var status : { #available; #limited; #exhausted };
    contactInfo : Text;
    createdBy : Common.UserId;
    timestamp : Common.Timestamp;
  };

  public type AidPointPublic = {
    id : Common.AidPointId;
    aidType : { #food; #water; #shelter };
    quantity : Text;
    lat : Float;
    lng : Float;
    status : { #available; #limited; #exhausted };
    contactInfo : Text;
    createdBy : Common.UserId;
    timestamp : Common.Timestamp;
  };
};
