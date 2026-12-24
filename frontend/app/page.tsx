import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { load } from "@/lib/server";
import type { Category, Page, Product } from "@/lib/types";

export default async function Home() {
  const [categories, newest, cheapest] = await Promise.all([
    load<Category[]>("/categories"),
    load<Page<Product>>("/products?size=8"),
    load<Page<Product>>("/products?size=4&maxPrice=2000000&inStock=true"),
  ]);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div>
            <h1>Linh kiện máy tính cho dàn PC của bạn</h1>
            <p>CPU, mainboard, RAM, card màn hình và ổ cứng. Miễn phí giao hàng cho đơn từ 2.000.000đ.</p>
            <Link href="/san-pham" className="btn">Xem sản phẩm</Link>
          </div>
          <img src="/hero.jpg" alt="Bên trong một dàn máy tính để bàn" />
        </div>
      </section>

      <section className="wrap block">
        <h2>Danh mục</h2>
        <div className="cats">
          {categories.map((c) => (
            <Link key={c.id} href={`/san-pham?category=${c.slug}`}><b>{c.name}</b><span>{c.productCount} sản phẩm</span></Link>
          ))}
        </div>
      </section>

      <section className="wrap block">
        <div className="block-head"><h2>Hàng mới về</h2><Link href="/san-pham">Xem tất cả</Link></div>
        <div className="grid">{newest.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="wrap block">
        <div className="block-head"><h2>Dưới 2 triệu đồng</h2><Link href="/san-pham?maxPrice=2000000">Xem tất cả</Link></div>
        <div className="grid">{cheapest.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>
    </>
  );
}
