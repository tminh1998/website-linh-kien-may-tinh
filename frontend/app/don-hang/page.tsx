"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import RequireLogin from "@/components/RequireLogin";
import { Status } from "@/components/ui";
import { api } from "@/lib/client";
import { dateTime, money } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function OrdersPage() {
  return <RequireLogin>{() => <Orders />}</RequireLogin>;
}

function Orders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { api<Order[]>("/orders").then(setOrders).catch((e) => setError(e.message)); }, []);

  if (error) return <p className="wrap block alert">{error}</p>;
  if (!orders) return <p className="wrap block muted">Đang tải đơn hàng...</p>;
  if (orders.length === 0)
    return <div className="wrap block empty"><h1>Bạn chưa có đơn hàng nào</h1><Link href="/san-pham" className="btn">Xem sản phẩm</Link></div>;

  return (
    <div className="wrap block">
      <h1>Đơn hàng của tôi</h1>
      <div className="panel">
        <table className="table">
          <thead><tr><th>Mã đơn</th><th>Ngày đặt</th><th>Sản phẩm</th><th className="num">Tổng tiền</th><th>Trạng thái</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.code}>
                <td><Link href={`/don-hang/${o.code}`}>{o.code}</Link></td>
                <td>{dateTime(o.createdAt)}</td>
                <td>{o.items[0].name}{o.items.length > 1 && ` và ${o.items.length - 1} sản phẩm khác`}</td>
                <td className="num">{money(o.total)}</td>
                <td><Status value={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
