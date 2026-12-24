"use client";

import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import OrderView from "@/components/OrderView";
import { useStore } from "@/components/Providers";
import RequireLogin from "@/components/RequireLogin";
import { useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Order } from "@/lib/types";

export default function OrderPage() {
  return <RequireLogin>{() => <Suspense><Detail /></Suspense>}</RequireLogin>;
}

function Detail() {
  const { code } = useParams<{ code: string }>();
  const justPlaced = useSearchParams().get("moi") === "1";
  const { toast } = useStore();
  const [order, setOrder] = useState<Order | null>(null);
  const [loadError, setLoadError] = useState("");
  const { busy, error, run } = useSubmit();
  useEffect(() => { api<Order>(`/orders/${code}`).then(setOrder).catch((e) => setLoadError(e.message)); }, [code]);

  if (loadError) return <p className="wrap block alert">{loadError}</p>;
  if (!order) return <p className="wrap block muted">Đang tải đơn hàng...</p>;
  return (
    <div className="wrap block">
      <h1>Đơn hàng {order.code}</h1>
      {justPlaced && <p className="notice">Đặt hàng thành công. Cửa hàng sẽ gọi cho bạn để xác nhận đơn.</p>}
      <OrderView order={order}>
        {error && <p className="alert">{error}</p>}
        {order.status === "PENDING" && (
          <button className="btn danger full" disabled={busy} onClick={() => run(async () => {
            setOrder(await api<Order>(`/orders/${code}/cancel`, "POST"));
            toast("Đã huỷ đơn hàng");
          })}>Huỷ đơn</button>
        )}
      </OrderView>
    </div>
  );
}
