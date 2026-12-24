import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap block empty">
      <h1>Không tìm thấy trang này</h1>
      <p>Có thể sản phẩm đã ngừng bán hoặc đường dẫn bị gõ sai.</p>
      <Link href="/san-pham" className="btn">Về trang sản phẩm</Link>
    </div>
  );
}
