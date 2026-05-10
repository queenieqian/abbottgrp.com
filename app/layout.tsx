import React from "react"
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "江苏阿博特新材料研发有限公司 | 航天级热防护材料领导者",
  description:
    "江苏阿博特专注航天级热防护材料研发定制，提供纳米硅复合材料、气凝胶替代材料、超薄隔热片等产品，覆盖新能源汽车、储能、航空航天等领域。",
  keywords:
    "纳米硅复合材料,气凝胶替代材料,超薄隔热片,新能源电池热防护,高温防火材料,航天级热防护",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
