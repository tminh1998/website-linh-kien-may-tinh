"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/Providers";
import { Field, useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Me } from "@/lib/types";

export default function RegisterPage() {
  const { setMe } = useStore();
  const router = useRouter();
  const { busy, error, fields, run } = useSubmit();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { phone, ...rest } = Object.fromEntries(new FormData(e.currentTarget));
    run(async () => {
      setMe(await api<Me>("/auth/register", "POST", { ...rest, phone: phone || null }));
      router.replace("/");
    });
  }

  return (
    <form className="wrap auth form" onSubmit={submit}>
      <h1>Đăng ký tài khoản</h1>
      <Field label="Họ và tên" error={fields.fullName}><input name="fullName" autoComplete="name" /></Field>
      <Field label="Email" error={fields.email}><input name="email" autoComplete="email" /></Field>
      <Field label="Số điện thoại (không bắt buộc)" error={fields.phone}><input name="phone" inputMode="numeric" autoComplete="tel" /></Field>
      <Field label="Mật khẩu, ít nhất 6 ký tự" error={fields.password}><input name="password" type="password" autoComplete="new-password" /></Field>
      {error && <p className="alert">{error}</p>}
      <button className="btn full" disabled={busy}>Tạo tài khoản</button>
      <p>Đã có tài khoản? <Link href="/dang-nhap">Đăng nhập</Link></p>
    </form>
  );
}
