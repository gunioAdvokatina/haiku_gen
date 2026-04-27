import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Хайку Генератор",
  description: "Генерирай хайку на всяка тема с изкуствен интелект",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <body>{children}</body>
    </html>
  );
}
