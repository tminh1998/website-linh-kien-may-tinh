"use client";

import { useStore } from "@/components/Providers";
import RequireLogin from "@/components/RequireLogin";
import { Field, useSubmit } from "@/components/ui";
import { api } from "@/lib/client";
import type { Me } from "@/lib/types";

export default function AccountPage() {
  return (
    <RequireLogin>
      {(me) => (
        <div className="wrap block">
          <h1>Tài khoản</h1>
          <div className="halves"><Profile me={me} /><Password /></div>
        </div>
      )}
    </RequireLogin>
  );
}

function Profile({ me }: { me: Me }) {
  const { setMe, toast } = useStore();
  const { busy, error, fields, run } = useSubmit();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { phone, ...rest } = Object.fromEntries(new FormData(e.currentTarget));
    run(async () => {
      setMe(await api<Me>("/auth/me", "PUT", { ...rest, phone: phone || null }));
      toast("Đã lưu thông tin");
    });
  }
  return (
    <form className="panel form" onSubmit={submit}>
      <h2>Thông tin cá nhân</h2>
      <Field label="Email"><input value={me.email} disabled /></Field>
      <Field label="Họ và tên" error={fields.fullName}><input name="fullName" defaultValue={me.fullName} /></Field>
      <Field label="Số điện thoại" error={fields.phone}><input name="phone" defaultValue={me.phone ?? ""} /></Field>
      <Field label="Địa chỉ" error={fields.address}><input name="address" defaultValue={me.address ?? ""} /></Field>
      {error && <p className="alert">{error}</p>}
      <button className="btn" disabled={busy}>Lưu thông tin</button>
    </form>
  );
}

function Password() {
  const { toast } = useStore();
  const { busy, error, fields, run } = useSubmit();

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    run(async () => {
      await api("/auth/password", "PUT", Object.fromEntries(new FormData(form)));
      form.reset();
      toast("Đã đổi mật khẩu");
    });
  }
  return (
    <form className="panel form" onSubmit={submit}>
      <h2>Đổi mật khẩu</h2>
      <Field label="Mật khẩu hiện tại" error={fields.oldPassword}><input name="oldPassword" type="password" autoComplete="current-password" /></Field>
      <Field label="Mật khẩu mới" error={fields.newPassword}><input name="newPassword" type="password" autoComplete="new-password" /></Field>
      {error && <p className="alert">{error}</p>}
      <button className="btn" disabled={busy}>Đổi mật khẩu</button>
    </form>
  );
}
