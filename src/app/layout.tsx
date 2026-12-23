import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shure World — creator program",
  description: "Shure World ships studio hardware to working creators in 48 hours.",
  icons: {
    icon: ["/favicon.svg", "/favicon.png", "/favicon.webp"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
