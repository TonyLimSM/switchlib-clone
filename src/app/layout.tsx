import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SwitchLib — Nintendo Switch Physical Collection Tracker",
  description: "Track, manage, and share your physical Nintendo Switch game collection.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0f0f23] text-white min-h-screen`}>
        <Navbar />
        <main>{children}</main>
        <footer className="border-t border-white/10 mt-20 py-8 text-center text-sm text-white/30">
          SwitchLib Clone — Not affiliated with Nintendo
        </footer>
      </body>
    </html>
  );
}
