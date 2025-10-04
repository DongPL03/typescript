import { Equal, Expect } from "@/type-utils";

// export const notification = Object.freeze({
//   ALERT: "alert",
//   WARNING: "warning",
//   DANGER: "danger",
// });
export const notification = {
  ALERT: "alert",
  WARNING: "warning",
  DANGER: "danger",
} as const;
type NotifcationAlert = typeof notification["ALERT"];
type tests = [Expect<Equal<NotifcationAlert, "alert">>];
