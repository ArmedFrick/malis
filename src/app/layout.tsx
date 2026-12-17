import type { Metadata } from "next";
import { DM_Sans, Playfair_Display, Kantumruy_Pro, Noto_Serif_Khmer } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
});

const kantumruy = Kantumruy_Pro({
  variable: "--font-khmer",
  subsets: ["khmer"],
});

const notoSerifKhmer = Noto_Serif_Khmer({
  variable: "--font-khmer-heading",
  subsets: ["khmer"],
});

export const metadata: Metadata = {
  title: "Malis — Authentic Cambodian Fine Dining",
  description:
    "Experience Cambodia's rich culinary heritage at Malis. Order online for dine-in, pickup, or delivery. Unofficial portfolio concept.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} ${kantumruy.variable} ${notoSerifKhmer.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <CartProvider>{children}</CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
