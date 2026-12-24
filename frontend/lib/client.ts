export class ApiError extends Error {
  constructor(public status: number, message: string, public fields: Record<string, string>) {
    super(message);
  }
}

export async function api<T = void>(path: string, method = "GET", body?: unknown): Promise<T> {
  const isForm = body instanceof FormData;
  const res = await fetch("/api" + path, {
    method,
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // backend tắt thì Next trả về trang lỗi HTML, không phải JSON
  }
  if (!res.ok) throw new ApiError(res.status, data?.message ?? "Máy chủ đang bận, bạn thử lại sau ít phút", data?.fields ?? {});
  return data;
}
