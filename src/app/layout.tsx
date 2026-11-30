import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI_THUC_CHIEN_2026 — Giới thiệu Team (PM, BA, FE, BE)",
  description:
    "Website giới thiệu năng lực tổng quan của team 4 thành viên (PM, BA, FE, BE) và hồ sơ chi tiết từng thành viên.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-dvh bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
