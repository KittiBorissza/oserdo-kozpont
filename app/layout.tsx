import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Őserdő Központ",
  description: "Rendezvényhelyszín csodás erdei környezetben, Bakonyszentkirály és Csesznek határán.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
