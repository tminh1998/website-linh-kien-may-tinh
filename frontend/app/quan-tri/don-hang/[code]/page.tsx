"use client";

import { useParams } from "next/navigation";
import OrderView from "@/components/OrderView";
import { useStore } from "@/components/Providers";
import { useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Order, OrderStatus } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

// Phải khớp với OrderStatus.canChangeTo bên Spring
const NEXT: Record<OrderStatus, [OrderStatus, string][]> = {
  PENDING: [["CONFIRMED", "Xác nhận đơn"], ["CANCELLED", "Huỷ đơn"]],
  CONFIRMED: [["SHIPPING", "Giao cho vận chuyển"], ["CANCELLED", "Huỷ đơn"]],
  SHIPPING: [["COMPLETED", "Khách đã nhận hàng"]],
  COMPLETED: [],
  CANCELLED: [],
};

export default function AdminOrder() {
  const { code } = useParams<{ code: string }>();
  const { toast } = useStore();
  const { data: order, error, reload } = useLoad<Order>(`/admin/orders/${code}`);
  const submit = useSubmit();

  if (error) return <p className="alert">{error}</p>;
  if (!order) return <p className="muted">Đang tải...</p>;
  return (
    <>
      <h1>Đơn {order.code}</h1>
      <OrderView order={order}>
        {submit.error && <p className="alert">{submit.error}</p>}
        <div className="stack">
          {NEXT[order.status].map(([status, label]) => (
            <button key={status} className={"btn full" + (status === "CANCELLED" ? " danger" : "")} disabled={submit.busy}
              onClick={() => submit.run(async () => { await api(`/admin/orders/${code}/status`, "PUT", { status }); toast("Đã cập nhật đơn"); reload(); })}>{label}</button>
          ))}
        </div>
      </OrderView>
    </>
  );
}
