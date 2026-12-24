"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/Providers";
import type { Product } from "@/lib/types";

export default function BuyBox({ p }: { p: Product }) {
  const { add } = useStore();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  if (p.stock === 0) return <button className="btn" disabled>Hết hàng</button>;
  return (
    <div className="buy">
      <input type="number" min={1} max={Math.min(p.stock, 20)} value={quantity} aria-label="Số lượng"
        onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value) || 1, p.stock, 20)))} />
      <button className="btn" onClick={() => { add(p, quantity); router.push("/gio-hang"); }}>Mua ngay</button>
      <button className="btn ghost" onClick={() => add(p, quantity)}>Thêm vào giỏ</button>
    </div>
  );
}
