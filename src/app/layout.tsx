import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import pkg from "@/../package.json";

const interSans = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bang Jack Food Delivery",
  description: "Aplikasi sederhana penitipan makanan ke Bang Jack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interSans.className}`}>
      <body>
        <nav className="fixed top-0 inset-x-0 z-50">
          <div className="max-w-[576px] mx-auto bg-gray-700 p-4 text-white">
            <p className="font-bold text-xl">Food Delivery</p>
          </div>
        </nav>
        <main className="relative max-w-[576px] pt-[76px] mx-auto px-5 pb-5 border w-full min-h-screen">
          {children}
          <Toaster position="top-center" />
          <hr className="mt-5" />
          <div className="mt-5 text-center flex justify-between">
            <p>
              @2025 🤖{" "}
              <a
                href="https://github.com/AdiSan103/warjack-platform"
                className="underline"
                target="_blank"
              >
                support us!👋
              </a>
            </p>
            <p>Version : {pkg.version}</p>
          </div>
        </main>
      </body>
    </html>
  );
}
