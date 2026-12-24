"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/Providers";
import { Pager } from "@/components/ui";
import { api } from "@/lib/client";
import { money } from "@/lib/format";
import type { Page, Product } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

export default function AdminProducts() {
  const { toast } = useStore();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const { data, error, reload } = useLoad<Page<Product>>(`/admin/products?size=10&page=${page}&q=${encodeURIComponent(q)}`);

  async function hide(p: Product) {
    try {
      await api(`/admin/products/${p.id}`, "DELETE");
      toast("Đã ngừng bán " + p.name);
      reload();
    } catch (e) {
      toast((e as Error).message);
    }
  }

  return (
    <>
      <div className="block-head"><h1>Sản phẩm</h1><Link href="/quan-tri/san-pham/moi" className="btn">Thêm sản phẩm</Link></div>
      <input className="find" placeholder="Tìm theo tên, hãng, danh mục" aria-label="Tìm sản phẩm trong kho" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
      {error && <p className="alert">{error}</p>}
      <div className="panel">
        <table className="table">
          <thead><tr><th>Sản phẩm</th><th>Danh mục</th><th className="num">Giá bán</th><th className="num">Tồn kho</th><th>Hiển thị</th><th /></tr></thead>
          <tbody>
            {data?.items.map((p) => (
              <tr key={p.id}>
                <td><div className="cell-product">{p.imageUrl && <img src={p.imageUrl} alt="" />}{p.name}</div></td>
                <td>{p.categoryName}</td>
                <td className="num">{money(p.price)}</td>
                <td className="num">{p.stock}</td>
                <td className="nowrap">{p.active ? "Đang bán" : "Ngừng bán"}</td>
                <td className="actions">
                  <Link href={`/quan-tri/san-pham/${p.id}`}>Sửa</Link>
                  {p.active && <button onClick={() => hide(p)}>Ngừng bán</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data && <Pager page={data.page} totalPages={data.totalPages} onChange={setPage} />}
    </>
  );
}
