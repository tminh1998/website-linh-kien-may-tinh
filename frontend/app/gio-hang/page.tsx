"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useStore } from "@/components/Providers";
import { FREE_SHIP_FROM, money, SHIPPING_FEE } from "@/lib/format";

export default function CartPage() {
  const { cart, setQuantity, remove } = useStore();
  const subtotal = cart.reduce((sum, x) => sum + x.price * x.quantity, 0);
  const fee = subtotal >= FREE_SHIP_FROM ? 0 : SHIPPING_FEE;

  if (cart.length === 0)
    return (
      <div className="wrap block empty">
        <h1>Giỏ hàng đang trống</h1>
        <Link href="/san-pham" className="btn">Xem sản phẩm</Link>
      </div>
    );

  return (
    <div className="wrap block">
      <h1>Giỏ hàng</h1>
      <div className="split">
        <section className="panel">
          <table className="table">
            <thead><tr><th>Sản phẩm</th><th className="num">Đơn giá</th><th>Số lượng</th><th className="num">Thành tiền</th><th /></tr></thead>
            <tbody>
              {cart.map((x) => (
                <tr key={x.id}>
                  <td><Link href={`/san-pham/${x.slug}`} className="cell-product">{x.imageUrl && <img src={x.imageUrl} alt="" />}{x.name}</Link></td>
                  <td className="num">{money(x.price)}</td>
                  <td>
                    <div className="stepper">
                      <button onClick={() => setQuantity(x.id, x.quantity - 1)} disabled={x.quantity <= 1} aria-label="Bớt một">-</button>
                      <span>{x.quantity}</span>
                      <button onClick={() => setQuantity(x.id, x.quantity + 1)} disabled={x.quantity >= Math.min(x.stock, 20)} aria-label="Thêm một">+</button>
                    </div>
                  </td>
                  <td className="num">{money(x.price * x.quantity)}</td>
                  <td><button className="icon-btn" onClick={() => remove(x.id)} aria-label={"Xoá " + x.name}><Trash2 size={17} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <aside className="panel">
          <h2>Tổng tiền</h2>
          <dl className="sum">
            <div><dt>Tạm tính</dt><dd>{money(subtotal)}</dd></div>
            <div><dt>Phí giao hàng</dt><dd>{fee ? money(fee) : "Miễn phí"}</dd></div>
            <div className="total"><dt>Tổng cộng</dt><dd>{money(subtotal + fee)}</dd></div>
          </dl>
          <Link href="/thanh-toan" className="btn full">Đặt hàng</Link>
        </aside>
      </div>
    </div>
  );
}
