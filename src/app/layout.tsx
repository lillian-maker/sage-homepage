import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";
import "../../public/assets/css/motion.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sage · 出海品牌的 AI 原生团队",
  description:
    "Sage 是出海品牌的 AI 原生团队：Sage App、Sage Store 与工作台共享实时经营数据与权限体系。53 位 AI 专家分工协同、交叉复核，判断有据可查，关键行动由你确认。",
  icons: {
    icon: "assets/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030408",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body id="top" className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          跳转到正文
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Script src="assets/js/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
