import type { Metadata, Viewport } from "next";
import { Mulish, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: 1920,
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Program Directory SWS - EAB University",
  description:
    "An audit of information architecture, search & filtering, content correlation, accessibility, and technical foundations for the EAB University Program Directory.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mulish.variable} ${jetbrainsMono.variable}`}>
      <body className="m-0 p-0 bg-[#15181b] font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
