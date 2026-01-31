import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muhammad Syifa Ghazaly | Software Developer",
  description: "Portfolio of Muhammad Syifa Ghazaly - Junior Software Developer specializing in Mobile and Backend Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0F111A] text-white overflow-x-hidden antialiased`}>
        {children}
      </body>
    </html>
  );
}
