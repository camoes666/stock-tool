import type { Metadata } from "next";
import { Manrope } from "next/font/google";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "물타기/불타기 시뮬레이터 | 평균단가 계산 투자 도구",
  description:
    "현재 평단가와 수량, 추가 매수 가격을 입력해 평균단가와 손익 변화를 즉시 확인하세요.",
  openGraph: {
    title: "물타기/불타기 시뮬레이터",
    description:
      "추가 매수 전후의 평균단가, 평가손익, 손익분기점 변화를 한 화면에서 확인할 수 있는 투자 도구입니다.",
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
