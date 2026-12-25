"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Search, ShoppingCart, UserRound } from "lucide-react";
import { api } from "@/lib/client";
import { useStore } from "./Providers";

export default function Header() {
  const { me, setMe, cart } = useStore();
  const router = useRouter();
  const admin = usePathname().startsWith("/quan-tri");
  const count = cart.reduce((sum, x) => sum + x.quantity, 0);

  async function logout() {
    await api("/auth/logout", "POST");
    setMe(null);
    router.push("/");
  }

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="logo">
          {/* con chip, cùng hình với app/icon.svg */}
          <svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true">
            <rect width="32" height="32" rx="6" fill="var(--main)" />
            <path d="M11 11h10v10H11z" fill="#fff" />
            <path d="M13 5v4M19 5v4M13 23v4M19 23v4M5 13h4M5 19h4M23 13h4M23 19h4" stroke="#fff" strokeWidth="2" />
          </svg>
          Core Station
        </Link>
        {!admin && (
          <form action="/san-pham" className="search" role="search">
            <input name="q" placeholder="Tìm CPU, RAM, ổ cứng..." aria-label="Tìm sản phẩm" />
            <button aria-label="Tìm"><Search size={18} /></button>
          </form>
        )}
        <nav className="header-nav">
          <Link href="/san-pham">Sản phẩm</Link>
          {me?.role === "ADMIN" && <Link href="/quan-tri">Quản trị</Link>}
          {me ? (
            <>
              <Link href="/don-hang">Đơn hàng</Link>
              <Link href="/tai-khoan" className="icon-link"><UserRound size={18} />{me.role === "ADMIN" ? me.fullName : me.fullName.split(" ").at(-1)}</Link>
              <button className="icon-link" onClick={logout} aria-label="Đăng xuất" title="Đăng xuất"><LogOut size={18} /></button>
            </>
          ) : (
            <Link href="/dang-nhap" className="icon-link"><UserRound size={18} />Đăng nhập</Link>
          )}
          <Link href="/gio-hang" className="icon-link cart-link"><ShoppingCart size={18} />Giỏ hàng<b>{count}</b></Link>
        </nav>
      </div>
    </header>
  );
}
