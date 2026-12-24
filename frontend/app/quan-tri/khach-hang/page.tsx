"use client";

import { useState } from "react";
import { useStore } from "@/components/Providers";
import { Pager } from "@/components/ui";
import { api } from "@/lib/client";
import { dateTime, money } from "@/lib/format";
import type { Page } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

type Customer = { id: number; fullName: string; email: string; phone: string | null; active: boolean; createdAt: string; orderCount: number; spent: number };

export default function AdminCustomers() {
  const { toast } = useStore();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const { data, error, reload } = useLoad<Page<Customer>>(`/admin/customers?page=${page}&q=${encodeURIComponent(q)}`);

  async function toggle(c: Customer) {
    try {
      await api(`/admin/customers/${c.id}/active?value=${!c.active}`, "PUT");
      toast(c.active ? "Đã khoá tài khoản" : "Đã mở khoá tài khoản");
      reload();
    } catch (e) {
      toast((e as Error).message);
    }
  }

  return (
    <>
      <h1>Khách hàng</h1>
      <input className="find" placeholder="Tên, email hoặc số điện thoại" aria-label="Tìm khách hàng" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
      {error && <p className="alert">{error}</p>}
      <div className="panel">
        <table className="table">
          <thead><tr><th>Họ tên</th><th>Liên hệ</th><th>Ngày đăng ký</th><th className="num">Số đơn</th><th className="num">Đã mua</th><th>Tài khoản</th><th /></tr></thead>
          <tbody>
            {data?.items.map((c) => (
              <tr key={c.id}>
                <td>{c.fullName}</td>
                <td>{c.email}<br /><span className="muted">{c.phone}</span></td>
                <td>{dateTime(c.createdAt)}</td>
                <td className="num">{c.orderCount}</td>
                <td className="num">{money(c.spent)}</td>
                <td>{c.active ? "Hoạt động" : "Đã khoá"}</td>
                <td className="actions"><button onClick={() => toggle(c)}>{c.active ? "Khoá" : "Mở khoá"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pager page={data.page} totalPages={data.totalPages} onChange={setPage} />}
    </>
  );
}
