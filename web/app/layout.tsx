import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SABER+",
  description: "Plataforma educativa SABER+",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
