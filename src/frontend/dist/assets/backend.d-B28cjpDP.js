var AlertSeverity = /* @__PURE__ */ ((AlertSeverity2) => {
  AlertSeverity2["low"] = "low";
  AlertSeverity2["high"] = "high";
  AlertSeverity2["critical"] = "critical";
  AlertSeverity2["medium"] = "medium";
  return AlertSeverity2;
})(AlertSeverity || {});
var AlertStatus = /* @__PURE__ */ ((AlertStatus2) => {
  AlertStatus2["resolved"] = "resolved";
  AlertStatus2["active"] = "active";
  return AlertStatus2;
})(AlertStatus || {});
var AlertType = /* @__PURE__ */ ((AlertType2) => {
  AlertType2["food"] = "food";
  AlertType2["info"] = "info";
  AlertType2["threat"] = "threat";
  AlertType2["shelter"] = "shelter";
  AlertType2["water"] = "water";
  AlertType2["medical"] = "medical";
  return AlertType2;
})(AlertType || {});
var FlagSeverity = /* @__PURE__ */ ((FlagSeverity2) => {
  FlagSeverity2["low"] = "low";
  FlagSeverity2["high"] = "high";
  FlagSeverity2["medium"] = "medium";
  return FlagSeverity2;
})(FlagSeverity || {});
var ReputationTier = /* @__PURE__ */ ((ReputationTier2) => {
  ReputationTier2["verified"] = "verified";
  ReputationTier2["bronze"] = "bronze";
  ReputationTier2["gold"] = "gold";
  ReputationTier2["silver"] = "silver";
  return ReputationTier2;
})(ReputationTier || {});
var ResourceType = /* @__PURE__ */ ((ResourceType2) => {
  ResourceType2["food"] = "food";
  ResourceType2["shelter"] = "shelter";
  ResourceType2["water"] = "water";
  return ResourceType2;
})(ResourceType || {});
var ResponseType = /* @__PURE__ */ ((ResponseType2) => {
  ResponseType2["requesting"] = "requesting";
  ResponseType2["canHelp"] = "canHelp";
  ResponseType2["offering"] = "offering";
  ResponseType2["interested"] = "interested";
  return ResponseType2;
})(ResponseType || {});
var Variant_exhausted_available_limited = /* @__PURE__ */ ((Variant_exhausted_available_limited2) => {
  Variant_exhausted_available_limited2["exhausted"] = "exhausted";
  Variant_exhausted_available_limited2["available"] = "available";
  Variant_exhausted_available_limited2["limited"] = "limited";
  return Variant_exhausted_available_limited2;
})(Variant_exhausted_available_limited || {});
export {
  AlertStatus as A,
  FlagSeverity as F,
  ResourceType as R,
  Variant_exhausted_available_limited as V,
  AlertType as a,
  AlertSeverity as b,
  ReputationTier as c,
  ResponseType as d
};
