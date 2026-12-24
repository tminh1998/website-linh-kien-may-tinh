import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { money } from "@/lib/format";
import { load } from "@/lib/server";
import type { Product } from "@/lib/types";
import BuyBox from "./BuyBox";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load<Product>(`/products/${(await params).slug}`);
  return { title: p.name, description: p.description ?? undefined };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [p, related] = await Promise.all([load<Product>(`/products/${slug}`), load<Product[]>(`/products/${slug}/related`)]);

  return (
    <div className="wrap block">
      <nav className="crumbs"><Link href="/san-pham">Sản phẩm</Link> / <Link href={`/san-pham?category=${p.categorySlug}`}>{p.categoryName}</Link></nav>
      <div className="detail">
        <div className="detail-img">{p.imageUrl && <img src={p.imageUrl} alt={p.name} />}</div>
        <div>
          <p className="card-brand">{p.brand}</p>
          <h1>{p.name}</h1>
          <p className="price big">{money(p.price)} {p.oldPrice && <s>{money(p.oldPrice)}</s>}</p>
          <p>{p.description}</p>
          <p className="muted">Bảo hành {p.warrantyMonths} tháng. {p.stock > 0 ? `Còn ${p.stock} chiếc trong kho.` : "Tạm hết hàng."}</p>
          <BuyBox p={p} />
        </div>
      </div>
      <section className="block">
        <h2>Thông số kỹ thuật</h2>
        <table className="table specs"><tbody>
          {Object.entries(p.specs).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
        </tbody></table>
      </section>
      {related.length > 0 && (
        <section className="block">
          <h2>Cùng danh mục</h2>
          <div className="grid">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
        </section>
      )}
    </div>
  );
}
