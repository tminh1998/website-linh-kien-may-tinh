"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/Providers";
import { Field, useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Me } from "@/lib/types";

export default function LoginPage() {
  const { setMe } = useStore();
  const router = useRouter();
  const { busy, error, fields, run } = useSubmit();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    run(async () => {
      const me = await api<Me>("/auth/login", "POST", body);
      setMe(me);
      const next = new URLSearchParams(location.search).get("next");
      // chỉ nhận đường dẫn nội bộ, tránh bị lợi dụng để chuyển sang trang lạ
      const safe = next && /^\/(?![/\\])/.test(next) ? next : null;
      router.replace(safe ?? (me.role === "ADMIN" ? "/quan-tri" : "/"));
    });
  }

  return (
    <form className="wrap auth form" onSubmit={submit}>
      <h1>Đăng nhập</h1>
      <Field label="Email" error={fields.email}><input name="email" type="email" autoComplete="email" /></Field>
      <Field label="Mật khẩu" error={fields.password}><input name="password" type="password" autoComplete="current-password" /></Field>
      {error && <p className="alert">{error}</p>}
      <button className="btn full" disabled={busy}>Đăng nhập</button>
      <p>Chưa có tài khoản? <Link href="/dang-ky">Đăng ký</Link></p>
    </form>
  );
}
