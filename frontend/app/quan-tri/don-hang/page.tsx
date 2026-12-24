"use client";

import Link from "next/link";
import { useState } from "react";
import { Pager, Status } from "@/components/ui";
import { dateTime, money, PAYMENT, STATUS } from "@/lib/format";
import type { OrderRow, Page } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

export default function AdminOrders() {
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const { data, error } = useLoad<Page<OrderRow>>(`/admin/orders?page=${page}&q=${encodeURIComponent(q)}${status && "&status=" + status}`);

  return (
    <>
      <h1>Đơn hàng</h1>
      <div className="toolbar">
        <input className="find" placeholder="Mã đơn, tên hoặc số điện thoại" aria-label="Tìm đơn hàng" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        <select value={status} aria-label="Lọc trạng thái" onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">Mọi trạng thái</option>
          {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {error && <p className="alert">{error}</p>}
      <div className="panel">
        <table className="table">
          <thead><tr><th>Mã đơn</th><th>Ngày đặt</th><th>Người nhận</th><th>Thanh toán</th><th className="num">Tổng tiền</th><th>Trạng thái</th></tr></thead>
          <tbody>
            {data?.items.map((o) => (
              <tr key={o.code}>
                <td><Link href={`/quan-tri/don-hang/${o.code}`}>{o.code}</Link></td>
                <td>{dateTime(o.createdAt)}</td>
                <td>{o.receiverName}<br /><span className="muted">{o.receiverPhone}</span></td>
                <td>{PAYMENT[o.paymentMethod]}</td>
                <td className="num">{money(o.total)}</td>
                <td><Status value={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {data?.items.length === 0 && <p className="muted">Không có đơn nào.</p>}
      </div>
      {data && <Pager page={data.page} totalPages={data.totalPages} onChange={setPage} />}
    </>
  );
}
