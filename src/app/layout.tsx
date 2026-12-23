import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shure World — creator program",
  description: "Shure World ships studio hardware to working creators in 48 hours.",
  icons: {
    icon: [
      { src: "/favicon.svg", type: "image/svg+xml" },
      { src: "/favicon.png", type: "image/png" },
      { src: "/favicon.webp", type: "image/webp" }
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
