"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/Providers";
import RequireLogin from "@/components/RequireLogin";
import { Field, useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import { FREE_SHIP_FROM, money, SHIPPING_FEE } from "@/lib/format";
import type { Me, Order } from "@/lib/types";

export default function CheckoutPage() {
  return <RequireLogin>{(me) => <Checkout me={me} />}</RequireLogin>;
}

function Checkout({ me }: { me: Me }) {
  const { cart, clear } = useStore();
  const router = useRouter();
  const { busy, error, fields, run } = useSubmit();
  const subtotal = cart.reduce((sum, x) => sum + x.price * x.quantity, 0);
  const fee = subtotal >= FREE_SHIP_FROM ? 0 : SHIPPING_FEE;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget));
    run(async () => {
      // chỉ gửi mã sản phẩm và số lượng, giá để server tự tính
      const items = cart.map((x) => ({ productId: x.id, quantity: x.quantity }));
      const order = await api<Order>("/orders", "POST", { ...form, items });
      router.push(`/don-hang/${order.code}?moi=1`);
      clear();
    });
  }

  if (cart.length === 0 && !busy)
    return <div className="wrap block empty"><h1>Chưa có gì để đặt</h1><Link href="/san-pham" className="btn">Xem sản phẩm</Link></div>;

  return (
    <form className="wrap block" onSubmit={submit}>
      <h1>Đặt hàng</h1>
      <div className="split">
        <section className="panel form">
          <h2>Thông tin nhận hàng</h2>
          <Field label="Người nhận" error={fields.receiverName}><input name="receiverName" defaultValue={me.fullName} autoComplete="name" /></Field>
          <Field label="Số điện thoại" error={fields.receiverPhone}><input name="receiverPhone" defaultValue={me.phone ?? ""} inputMode="numeric" autoComplete="tel" /></Field>
          <Field label="Địa chỉ" error={fields.shippingAddress}><input name="shippingAddress" defaultValue={me.address ?? ""} autoComplete="street-address" /></Field>
          <Field label="Ghi chú (không bắt buộc)" error={fields.note}><textarea name="note" rows={3} /></Field>
          <fieldset className="pay">
            <legend>Thanh toán</legend>
            <label><input type="radio" name="paymentMethod" value="COD" defaultChecked />Trả tiền khi nhận hàng</label>
            <label><input type="radio" name="paymentMethod" value="BANK_TRANSFER" />Chuyển khoản, cửa hàng gọi xác nhận và gửi số tài khoản</label>
          </fieldset>
        </section>
        <aside className="panel">
          <h2>Đơn của bạn</h2>
          <ul className="mini">{cart.map((x) => <li key={x.id}><span>{x.name} x {x.quantity}</span><b>{money(x.price * x.quantity)}</b></li>)}</ul>
          <dl className="sum">
            <div><dt>Tạm tính</dt><dd>{money(subtotal)}</dd></div>
            <div><dt>Phí giao hàng</dt><dd>{fee ? money(fee) : "Miễn phí"}</dd></div>
            <div className="total"><dt>Tổng cộng</dt><dd>{money(subtotal + fee)}</dd></div>
          </dl>
          {error && <p className="alert">{error}</p>}
          <button className="btn full" disabled={busy}>{busy ? "Đang gửi đơn..." : "Xác nhận đặt hàng"}</button>
        </aside>
      </div>
    </form>
  );
}
