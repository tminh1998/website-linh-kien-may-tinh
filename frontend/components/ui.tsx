"use client";

import { useState } from "react";
import { ApiError } from "@/lib/client";
import { STATUS } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

export function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <em>{error}</em>}
    </label>
  );
}

export function Status({ value }: { value: OrderStatus }) {
  return <span className={"status " + value.toLowerCase()}>{STATUS[value]}</span>;
}

export function Pager({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <div className="pager">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button key={n} aria-current={n === page ? "page" : undefined} onClick={() => onChange(n)}>{n}</button>
      ))}
    </div>
  );
}

/** Gom phần gửi form dùng chung: khoá nút khi đang gửi, nhận lỗi theo từng ô. */
export function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fields, setFields] = useState<Record<string, string>>({});

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    setFields({});
    try {
      await action();
    } catch (e) {
      const err = e instanceof ApiError ? e : null;
      setFields(err?.fields ?? {});
      if (!err || Object.keys(err.fields).length === 0) setError(err?.message ?? "Không kết nối được máy chủ");
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, fields, run };
}
