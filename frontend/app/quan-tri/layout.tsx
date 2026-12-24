"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import RequireLogin from "@/components/RequireLogin";

const MENU = [
  ["/quan-tri", "Tổng quan"], ["/quan-tri/don-hang", "Đơn hàng"], ["/quan-tri/san-pham", "Sản phẩm"],
  ["/quan-tri/danh-muc", "Danh mục"], ["/quan-tri/khach-hang", "Khách hàng"],
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const active = (href: string) => (href === "/quan-tri" ? path === href : path.startsWith(href));
  return (
    <RequireLogin admin>
      {() => (
        <div className="wrap admin">
          <nav>{MENU.map(([href, label]) => <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}>{label}</Link>)}</nav>
          <div>{children}</div>
        </div>
      )}
    </RequireLogin>
  );
}
