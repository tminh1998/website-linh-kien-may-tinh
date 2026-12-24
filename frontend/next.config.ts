import type { NextConfig } from "next";

const api = process.env.API_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  // Trình duyệt chỉ gọi /api trên cùng tên miền, Next chuyển tiếp sang Spring.
  // Làm vậy cookie đăng nhập dùng được luôn mà không phải cấu hình CORS.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
  },
};

export default nextConfig;
