"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "./client";

/** Tải dữ liệu cho trang quản trị, gọi reload() sau khi thêm/sửa/xoá. */
export function useLoad<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let old = false; // gõ tìm kiếm nhanh thì bỏ qua kết quả của lần gọi trước
    api<T>(path)
      .then((d) => { if (!old) { setData(d); setError(""); } })
      .catch((e) => { if (!old) setError(e.message); });
    return () => { old = true; };
  }, [path, version]);

  return { data, error, reload: useCallback(() => setVersion((v) => v + 1), []) };
}
