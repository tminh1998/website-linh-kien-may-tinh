import type { OrderStatus, PaymentMethod } from "./types";

export const money = (n: number) => n.toLocaleString("vi-VN") + "đ";

export const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

export const STATUS: Record<OrderStatus, string> = {
  PENDING: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  SHIPPING: "Đang giao",
  COMPLETED: "Hoàn thành",
  CANCELLED: "Đã huỷ",
};

export const PAYMENT: Record<PaymentMethod, string> = {
  COD: "Trả tiền khi nhận hàng",
  BANK_TRANSFER: "Chuyển khoản",
};

export const SHIPPING_FEE = 30_000;
export const FREE_SHIP_FROM = 2_000_000;
