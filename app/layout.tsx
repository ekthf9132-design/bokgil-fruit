import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "복길네청과 | 신선한 과일 전문점",
  description:
    "경기 성남시 중원구 복길네청과. 제철과일, 수입과일, 명절 선물세트를 신선하게 제공합니다. 전화: 031-751-0929",
  keywords: "복길네청과, 과일, 성남 과일, 제철과일, 수입과일, 명절선물, 청과",
  openGraph: {
    title: "복길네청과 | 신선한 과일 전문점",
    description: "성남시 신선한 과일 전문점. 제철과일·수입과일·명절 선물세트.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
