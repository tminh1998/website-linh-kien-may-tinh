import type { Metadata } from "next";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: { default: "Core Station - Linh kiện máy tính", template: "%s | Core Station" },
  description: "Bán CPU, mainboard, RAM, card màn hình, ổ cứng và thiết bị máy tính.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <footer className="footer">
            <div className="wrap">
              <p><b>Core Station</b><br />Bán linh kiện và thiết bị máy tính.</p>
              <p>Miễn phí giao hàng cho đơn từ 2.000.000đ.<br />Bảo hành theo thời hạn ghi ở từng sản phẩm.</p>
              <p>Bài tập lớn môn Công nghệ web, lớp T02-25.<br />Ảnh sản phẩm: Wikimedia Commons, nguồn ghi trong ANH.md.</p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
