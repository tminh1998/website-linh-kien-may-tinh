import Link from "next/link";
import { money } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/san-pham/${p.slug}`} className="card">
      <div className="card-img">
        {p.imageUrl && <img src={p.imageUrl} alt={p.name} loading="lazy" />}
        {p.oldPrice && <span className="sale">-{Math.round((1 - p.price / p.oldPrice) * 100)}%</span>}
      </div>
      <p className="card-brand">{p.brand}</p>
      <h3>{p.name}</h3>
      <p className="price">{money(p.price)} {p.oldPrice && <s>{money(p.oldPrice)}</s>}</p>
      <p className={p.stock > 0 ? "stock" : "stock out"}>{p.stock > 0 ? "Còn hàng" : "Hết hàng"}</p>
    </Link>
  );
}
