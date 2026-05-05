import type { Metadata, Viewport } from "next";
import { Oswald, Lato } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Faught Lawn Care | Loyal · Local · Trusted | Jasper, AR",
  description:
    "Professional lawn care services in Jasper, Arkansas. From mowing to full landscaping — we make your property look its absolute best, every single time.",
};

export const viewport: Viewport = {
  themeColor: "#1a3a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${lato.variable} scroll-smooth`}>
      <body className="font-sans bg-cream text-text-dark overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
