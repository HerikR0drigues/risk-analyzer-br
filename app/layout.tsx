import type { Metadata } from "next";
import { ReduxProvider } from "@/store/provider";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Risk Analyzer BR",
  description: "Análise de risco de empresas brasileiras via CNPJ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <ReduxProvider>
        <body className="min-h-full flex flex-col">{children}</body>
      </ReduxProvider>
    </html>
  );
}
