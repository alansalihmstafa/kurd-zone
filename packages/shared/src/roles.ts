export const ROLES = ["CUSTOMER", "SELLER", "DRIVER", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "PICKED_UP",
  "ON_THE_WAY",
  "DELIVERED",
  "CANCELLED",
  "RETURNED",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const PAYMENT_METHODS = ["COD", "STRIPE", "FASTPAY", "FIB", "ZAIN_CASH"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
