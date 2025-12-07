import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Bodhivana Journey - ทัวร์แสวงบุญอินเดีย พุทธคยา พาราณสี",
  description: "ทัวร์แสวงบุญอินเดีย 5 วัน 4 คืน พุทธคยา พาราณสี นาลันทา ราชคฤห์ บินตรงการบินไทย จัดเองดูแลเอง ไม่ส่งต่อ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
