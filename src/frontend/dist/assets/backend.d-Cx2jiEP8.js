import { c as createLucideIcon } from "./index-B7BsGDo3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);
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
  Droplets as D,
  House as H,
  ResourceType as R,
  Variant_exhausted_available_limited as V,
  AlertType as a,
  AlertSeverity as b,
  ResponseType as c
};
