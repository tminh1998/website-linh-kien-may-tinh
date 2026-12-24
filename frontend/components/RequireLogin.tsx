"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "./Providers";
import type { Me } from "@/lib/types";

/** Chỉ để điều hướng cho tiện. Quyền thật vẫn do Spring kiểm tra ở từng API. */
export default function RequireLogin({ admin = false, children }: { admin?: boolean; children: (me: Me) => React.ReactNode }) {
  const { me } = useStore();
  const router = useRouter();
  const path = usePathname();
  const allowed = me && (!admin || me.role === "ADMIN");

  useEffect(() => {
    if (me === null) router.replace("/dang-nhap?next=" + encodeURIComponent(path));
    else if (me && !allowed) router.replace("/");
  }, [me, allowed, path, router]);

  if (!me || !allowed) return <p className="wrap block muted">Đang kiểm tra đăng nhập...</p>;
  return <>{children(me)}</>;
}
