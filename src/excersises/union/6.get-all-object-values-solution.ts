import { Equal, Expect } from "@/type-utils";

export const notification = {
  ALERT: "alert",
  WARNING: "warning",
  DANGER: "danger",
} as const;
type NotificationKey = keyof typeof notification
type Notification = typeof notification[NotificationKey];
type tests = [Expect<Equal<Notification, "alert" | "warning" | "danger">>];
