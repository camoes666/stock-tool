import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Stock Tool | 투자 계산 도구 모음",
  description:
    "물타기/불타기 시뮬레이터를 시작으로 배당, 적정가, 복리 계산기까지 확장 가능한 투자 도구 모음입니다.",
  openGraph: {
    title: "Stock Tool",
    description:
      "여러 투자 계산기를 한 곳에서 관리할 수 있는 확장형 투자 도구 사이트입니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${manrope.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
