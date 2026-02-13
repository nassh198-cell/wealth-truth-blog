import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

// Pretendard 폰트는 CDN으로 로드 (globals.css에서 임포트)

export const metadata: Metadata = {
  title: "HORANGI | 부의 격차, 그 진실",
  description: "왜 그들만 부자가 되는가? 부의 비밀을 파헤치는 프리미엄 인사이트 블로그",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
        <GoogleAnalytics gaId="G-0CMETS3W28" />
      </body>
    </html>
  );
}
