import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { MotionProvider } from "@/components/motion/motion-provider";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";
import "../../public/assets/css/motion.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_TITLE = "Sage · 出海生意，交给 AI 团队";
const SITE_DESCRIPTION =
  "Sage 是一支 53 位 AI 专家组成的出海团队：选品、上架、投放、补货、对账都能接手。结论有出处，改动等你确认。";

export const metadata: Metadata = {
  metadataBase: new URL("https://lillian-maker.github.io/sage-homepage/"),
  alternates: {
    canonical: "./",
    languages: {
      "zh-CN": "./",
      en: "./?lang=en",
      "x-default": "./",
    },
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: "assets/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "Sage",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "./",
    images: [
      {
        url: "assets/og/sage-share.jpg",
        width: 1200,
        height: 630,
        alt: "Sage · 出海生意，交给 AI 团队",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["assets/og/sage-share.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030408",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://lillian-maker.github.io/sage-homepage/#organization",
      name: "Sage",
      legalName: "深圳市众妙之门科技有限公司",
      url: "https://lillian-maker.github.io/sage-homepage/",
      logo: "https://lillian-maker.github.io/sage-homepage/assets/brand/sage-logo-product.svg",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://lillian-maker.github.io/sage-homepage/#software",
      name: "Sage",
      applicationCategory: "BusinessApplication",
      operatingSystem: "macOS, Web",
      inLanguage: "zh-CN",
      url: "https://lillian-maker.github.io/sage-homepage/",
      image: "https://lillian-maker.github.io/sage-homepage/assets/og/sage-share.jpg",
      description: metadata.description,
      publisher: {
        "@id": "https://lillian-maker.github.io/sage-homepage/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body id="top" className="min-h-screen bg-background text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          跳转到正文
        </a>
        <MotionProvider>
          <LangProvider>{children}</LangProvider>
        </MotionProvider>
        <Script src="assets/js/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
