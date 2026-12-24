export type Category = { id: number; name: string; slug: string; sortOrder: number; productCount: number };

export type Product = {
  id: number; name: string; slug: string; brand: string; price: number; oldPrice: number | null;
  stock: number; warrantyMonths: number; imageUrl: string | null; description: string | null;
  specs: Record<string, string>; active: boolean; categoryId: number; categoryName: string; categorySlug: string;
};

export type Page<T> = { items: T[]; page: number; totalPages: number; total: number };

export type Me = { id: number; fullName: string; email: string; phone: string | null; address: string | null; role: "CUSTOMER" | "ADMIN" };

export type OrderStatus = "PENDING" | "CONFIRMED" | "SHIPPING" | "COMPLETED" | "CANCELLED";
export type PaymentMethod = "COD" | "BANK_TRANSFER";

export type OrderRow = {
  code: string; receiverName: string; receiverPhone: string; total: number;
  paymentMethod: PaymentMethod; status: OrderStatus; createdAt: string;
};

export type Order = OrderRow & {
  customerEmail: string; shippingAddress: string; note: string | null; subtotal: number; shippingFee: number;
  items: { productId: number; slug: string; name: string; imageUrl: string | null; unitPrice: number; quantity: number }[];
};
