import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_SC } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MOKU | 木刻 — 将美好设计收入掌心",
  description:
    "北欧-东方融合美学家具品牌 MOKU App，浏览系列、预约体验、专属优惠尽在掌心。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      className={`${cormorant.variable} ${inter.variable} ${notoSerifSC.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
