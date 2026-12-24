import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { load } from "@/lib/server";
import type { Category, Page, Product } from "@/lib/types";

export const metadata: Metadata = { title: "Sản phẩm" };

type Search = Record<string, string | string[] | undefined>;

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const search = await searchParams;
  const one = (key: string) => (Array.isArray(search[key]) ? search[key][0] : search[key]) ?? "";
  const chosenBrands = [search.brand ?? []].flat();

  // Bộ lọc nằm hết trên thanh địa chỉ nên copy link gửi người khác vẫn ra đúng kết quả
  const query = new URLSearchParams();
  for (const key of ["q", "category", "minPrice", "maxPrice", "inStock", "sort"]) if (one(key)) query.set(key, one(key));
  chosenBrands.forEach((b) => query.append("brand", b));
  const pageHref = (n: number) => { const next = new URLSearchParams(query); next.set("page", String(n)); return "/san-pham?" + next; };

  const [categories, brands, result] = await Promise.all([
    load<Category[]>("/categories"),
    load<string[]>("/brands"),
    load<Page<Product>>(`/products?${query}&size=12&page=${Number(one("page")) || 1}`),
  ]);
  const current = categories.find((c) => c.slug === one("category"));

  return (
    <div className="wrap block shop">
      <input type="checkbox" id="mo-loc" className="filter-toggle" />
      <label htmlFor="mo-loc" className="btn ghost filter-button">Bộ lọc</label>
      <form className="filters" key={query.toString()}>
        {one("q") && <input type="hidden" name="q" value={one("q")} />}
        <fieldset>
          <legend>Danh mục</legend>
          <label><input type="radio" name="category" value="" defaultChecked={!current} />Tất cả</label>
          {categories.map((c) => (
            <label key={c.id}><input type="radio" name="category" value={c.slug} defaultChecked={current?.id === c.id} />{c.name}</label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Khoảng giá (đồng)</legend>
          <div className="range">
            <input type="number" name="minPrice" min={0} step={100000} placeholder="Từ" aria-label="Giá từ" defaultValue={one("minPrice")} />
            <input type="number" name="maxPrice" min={0} step={100000} placeholder="Đến" aria-label="Giá đến" defaultValue={one("maxPrice")} />
          </div>
        </fieldset>
        <fieldset className="brands">
          <legend>Hãng</legend>
          {brands.map((b) => (
            <label key={b}><input type="checkbox" name="brand" value={b} defaultChecked={chosenBrands.includes(b)} />{b}</label>
          ))}
        </fieldset>
        <label><input type="checkbox" name="inStock" value="true" defaultChecked={one("inStock") === "true"} />Chỉ hiện hàng còn</label>
        <label className="field"><span>Sắp xếp</span>
          <select name="sort" defaultValue={one("sort")}>
            <option value="">Mới nhất</option>
            <option value="price_asc">Giá thấp đến cao</option>
            <option value="price_desc">Giá cao đến thấp</option>
            <option value="name">Tên A-Z</option>
          </select>
        </label>
        <button className="btn">Lọc sản phẩm</button>
        <Link href="/san-pham" className="btn ghost">Bỏ lọc</Link>
      </form>

      <div>
        <h1>{one("q") ? `Kết quả cho "${one("q")}"` : current?.name ?? "Tất cả sản phẩm"}</h1>
        <p className="muted">{result.total} sản phẩm</p>
        {result.items.length === 0 ? (
          <div className="empty"><p>Chưa có sản phẩm nào khớp với bộ lọc này.</p></div>
        ) : (
          <div className="grid three">{result.items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
        {result.totalPages > 1 && (
          <nav className="pager" aria-label="Phân trang">
            {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((n) => (
              <Link key={n} href={pageHref(n)} aria-current={n === result.page ? "page" : undefined}>{n}</Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
