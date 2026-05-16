import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "沐悦宠物洗护馆",
  description: "猫狗洗护、造型、皮毛护理预约页面。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
