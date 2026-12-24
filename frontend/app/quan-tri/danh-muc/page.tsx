"use client";

import { useState } from "react";
import { useStore } from "@/components/Providers";
import { Field, useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Category } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

export default function AdminCategories() {
  const { toast } = useStore();
  const { data, reload } = useLoad<Category[]>("/categories");
  const [editing, setEditing] = useState<Category | null>(null);
  const { busy, error, fields, run } = useSubmit();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    run(async () => {
      await api("/admin/categories" + (editing ? `/${editing.id}` : ""), editing ? "PUT" : "POST",
        { name: f.get("name"), sortOrder: Number(f.get("sortOrder")) });
      form.reset();
      setEditing(null);
      toast("Đã lưu danh mục");
      reload();
    });
  }

  return (
    <>
      <h1>Danh mục</h1>
      <div className="split">
        <div className="panel">
          <table className="table">
            <thead><tr><th>Tên</th><th>Đường dẫn</th><th className="num">Thứ tự</th><th className="num">Sản phẩm</th><th /></tr></thead>
            <tbody>
              {data?.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td><td>{c.slug}</td><td className="num">{c.sortOrder}</td><td className="num">{c.productCount}</td>
                  <td className="actions">
                    <button onClick={() => setEditing(c)}>Sửa</button>
                    <button onClick={() => run(async () => { await api(`/admin/categories/${c.id}`, "DELETE"); toast("Đã xoá danh mục"); reload(); })}>Xoá</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form className="panel form" onSubmit={submit} key={editing?.id ?? `new-${data?.length}`}>
          <h2>{editing ? "Sửa danh mục" : "Thêm danh mục"}</h2>
          <Field label="Tên danh mục" error={fields.name}><input name="name" defaultValue={editing?.name} /></Field>
          <Field label="Thứ tự hiển thị"><input name="sortOrder" type="number" defaultValue={editing?.sortOrder ?? (data?.length ?? 0) + 1} /></Field>
          {error && <p className="alert">{error}</p>}
          <button className="btn" disabled={busy}>Lưu danh mục</button>
          {editing && <button type="button" className="btn ghost" onClick={() => setEditing(null)}>Thôi sửa</button>}
        </form>
      </div>
    </>
  );
}
