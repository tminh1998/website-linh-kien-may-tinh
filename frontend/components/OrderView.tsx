import { dateTime, money, PAYMENT } from "@/lib/format";
import type { Order } from "@/lib/types";
import { Status } from "./ui";

export default function OrderView({ order, children }: { order: Order; children?: React.ReactNode }) {
  return (
    <div className="split">
      <section className="panel">
        <h2>Sản phẩm</h2>
        <table className="table">
          <thead><tr><th>Tên</th><th className="num">Đơn giá</th><th className="num">SL</th><th className="num">Thành tiền</th></tr></thead>
          <tbody>
            {order.items.map((i) => (
              <tr key={i.productId}>
                <td><div className="cell-product">{i.imageUrl && <img src={i.imageUrl} alt="" />}{i.name}</div></td>
                <td className="num">{money(i.unitPrice)}</td>
                <td className="num">{i.quantity}</td>
                <td className="num">{money(i.unitPrice * i.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="sum">
          <div><dt>Tạm tính</dt><dd>{money(order.subtotal)}</dd></div>
          <div><dt>Phí giao hàng</dt><dd>{order.shippingFee ? money(order.shippingFee) : "Miễn phí"}</dd></div>
          <div className="total"><dt>Tổng cộng</dt><dd>{money(order.total)}</dd></div>
        </dl>
      </section>
      <aside className="panel">
        <h2>Thông tin đơn</h2>
        <dl className="info">
          <dt>Trạng thái</dt><dd><Status value={order.status} /></dd>
          <dt>Ngày đặt</dt><dd>{dateTime(order.createdAt)}</dd>
          <dt>Người nhận</dt><dd>{order.receiverName}</dd>
          <dt>Điện thoại</dt><dd>{order.receiverPhone}</dd>
          <dt>Địa chỉ</dt><dd>{order.shippingAddress}</dd>
          <dt>Thanh toán</dt><dd>{PAYMENT[order.paymentMethod]}</dd>
          {order.note && <><dt>Ghi chú</dt><dd>{order.note}</dd></>}
        </dl>
        {children}
      </aside>
    </div>
  );
}
