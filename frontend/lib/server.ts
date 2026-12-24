import { notFound } from "next/navigation";

const base = process.env.API_URL ?? "http://localhost:8080";

/** Dùng trong server component: gọi thẳng Spring, không đi vòng qua rewrite. */
export async function load<T>(path: string): Promise<T> {
  const res = await fetch(base + "/api" + path, { cache: "no-store" });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`API trả về ${res.status} khi gọi ${path}`);
  return res.json();
}
