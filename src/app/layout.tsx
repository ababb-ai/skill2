import type { Metadata } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import "../styles/animations.css";
import Navigation from "@/components/Navigation";
import AuthProviderWrapper from "@/components/AuthProviderWrapper";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-noto-sans-sc",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "一万小时 - 技能挑战社区",
  description: "AI驱动的沉浸式技能成长社区，分享学习过程，互相鼓励，可视化进步轨迹",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body
        className={`${inter.variable} ${notoSansSC.variable} font-sans antialiased bg-gray-50 min-h-screen text-gray-900`}
      >
        <AuthProviderWrapper>
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
            <Footer />
          </div>
        </AuthProviderWrapper>
      </body>
    </html>
  );
}
