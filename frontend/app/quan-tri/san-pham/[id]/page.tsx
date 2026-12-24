"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/Providers";
import { Field, useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Category, Product } from "@/lib/types";
import { useLoad } from "@/lib/useLoad";

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  return id === "moi" ? <Form /> : <LoadThenForm id={id} />;
}

function LoadThenForm({ id }: { id: string }) {
  const { data, error } = useLoad<Product>(`/admin/products/${id}`);
  if (error) return <p className="alert">{error}</p>;
  return data ? <Form product={data} /> : <p className="muted">Đang tải...</p>;
}

// Thông số nhập mỗi dòng một cặp "Tên: giá trị"
const specsToText = (specs: Record<string, string> = {}) => Object.entries(specs).map(([k, v]) => `${k}: ${v}`).join("\n");
const textToSpecs = (text: string) =>
  Object.fromEntries(text.split("\n").map((line) => line.split(/:(.*)/).map((s) => s.trim())).filter(([k, v]) => k && v));

function Form({ product }: { product?: Product }) {
  const router = useRouter();
  const { toast } = useStore();
  const { data: categories } = useLoad<Category[]>("/categories");
  const [image, setImage] = useState(product?.imageUrl ?? "");
  const { busy, error, fields, run } = useSubmit();

  function upload(file?: File) {
    if (!file) return;
    const body = new FormData();
    body.set("file", file);
    run(async () => setImage((await api<{ url: string }>("/admin/images", "POST", body)).url));
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = (key: string) => String(f.get(key) ?? "").trim();
    run(async () => {
      await api("/admin/products" + (product ? `/${product.id}` : ""), product ? "PUT" : "POST", {
        categoryId: Number(text("categoryId")) || null, name: text("name"), brand: text("brand"),
        price: Number(text("price")), oldPrice: text("oldPrice") ? Number(text("oldPrice")) : null,
        stock: Number(text("stock")), warrantyMonths: Number(text("warrantyMonths")),
        imageUrl: image || null, description: text("description"), specs: textToSpecs(text("specs")), active: f.get("active") === "on",
      });
      toast("Đã lưu sản phẩm");
      router.push("/quan-tri/san-pham");
    });
  }

  if (!categories) return <p className="muted">Đang tải...</p>;
  return (
    <form className="form" onSubmit={submit}>
      <h1>{product ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h1>
      <div className="halves">
        <div className="panel form">
          <Field label="Tên sản phẩm" error={fields.name}><input name="name" defaultValue={product?.name} /></Field>
          <Field label="Danh mục" error={fields.categoryId}>
            <select name="categoryId" defaultValue={product?.categoryId ?? ""}>
              <option value="">Chọn danh mục</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Hãng" error={fields.brand}><input name="brand" defaultValue={product?.brand} /></Field>
          <div className="range">
            <Field label="Giá bán (đồng)" error={fields.price}><input name="price" type="number" defaultValue={product?.price} /></Field>
            <Field label="Giá gốc nếu đang giảm" error={fields.oldPrice}><input name="oldPrice" type="number" defaultValue={product?.oldPrice ?? ""} /></Field>
          </div>
          <div className="range">
            <Field label="Tồn kho" error={fields.stock}><input name="stock" type="number" defaultValue={product?.stock ?? 0} /></Field>
            <Field label="Bảo hành (tháng)" error={fields.warrantyMonths}><input name="warrantyMonths" type="number" defaultValue={product?.warrantyMonths ?? 12} /></Field>
          </div>
        </div>
        <div className="panel form">
          <Field label="Ảnh sản phẩm (JPG, PNG, tối đa 5MB)"><input type="file" accept="image/jpeg,image/png" onChange={(e) => upload(e.target.files?.[0])} /></Field>
          {image && <img className="preview" src={image} alt="Ảnh đang dùng" />}
          <Field label="Mô tả" error={fields.description}><textarea name="description" rows={4} defaultValue={product?.description ?? ""} /></Field>
          <Field label="Thông số, mỗi dòng một mục"><textarea name="specs" rows={6} placeholder={"Socket: AM4\nSố nhân: 6"} defaultValue={specsToText(product?.specs)} /></Field>
          <label className="check"><input type="checkbox" name="active" defaultChecked={product?.active ?? true} />Đang bán</label>
        </div>
      </div>
      {error && <p className="alert">{error}</p>}
      <button className="btn" disabled={busy}>Lưu sản phẩm</button>
    </form>
  );
}
