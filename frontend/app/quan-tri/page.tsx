"use client";

import Link from "next/link";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

type Dashboard = {
  monthRevenue: number; pendingOrders: number; totalOrders: number; customers: number;
  days: { label: string; revenue: number }[];
  topProducts: { name: string; sold: number; revenue: number }[];
  lowStock: Product[];
};

export default function DashboardPage() {
  const { data, error } = useLoad<Dashboard>("/admin/dashboard");
  if (error) return <p className="alert">{error}</p>;
  if (!data) return <p className="muted">Đang tải số liệu...</p>;
  const max = Math.max(...data.days.map((d) => d.revenue), 1);

  return (
    <>
      <h1>Tổng quan</h1>
      <div className="stats">
        <div><span>Doanh thu tháng này</span><b>{money(data.monthRevenue)}</b></div>
        <div><span>Đơn chờ xác nhận</span><b>{data.pendingOrders}</b></div>
        <div><span>Tổng số đơn</span><b>{data.totalOrders}</b></div>
        <div><span>Khách hàng</span><b>{data.customers}</b></div>
      </div>
      <section className="panel">
        <h2>Doanh thu 14 ngày gần đây (triệu đồng)</h2>
        <div className="bars">
          {data.days.map((d) => (
            <div key={d.label} title={`${d.label}: ${money(d.revenue)}`}>
              <small>{d.revenue ? (d.revenue / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) : ""}</small>
              <i style={{ height: `${(d.revenue / max) * 150}px` }} />
              <span>{d.label}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="halves">
        <section className="panel">
          <h2>Bán chạy</h2>
          <table className="table"><thead><tr><th>Sản phẩm</th><th className="num">Đã bán</th><th className="num">Doanh thu</th></tr></thead>
            <tbody>{data.topProducts.map((p) => <tr key={p.name}><td>{p.name}</td><td className="num">{p.sold}</td><td className="num">{money(p.revenue)}</td></tr>)}</tbody></table>
        </section>
        <section className="panel">
          <h2>Sắp hết hàng</h2>
          <table className="table"><thead><tr><th>Sản phẩm</th><th className="num">Còn lại</th></tr></thead>
            <tbody>{data.lowStock.map((p) => <tr key={p.id}><td><Link href={`/quan-tri/san-pham/${p.id}`}>{p.name}</Link></td><td className="num">{p.stock}</td></tr>)}</tbody></table>
        </section>
      </div>
    </>
  );
}
