import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gothubby",
  description: "18+ paid chat marketplace MVP scaffold"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
