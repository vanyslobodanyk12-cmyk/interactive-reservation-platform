import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ресторан Ліхтар | Відчуйте заклад до першого візиту",
  description:
    "Перший статичний зріз AI-first платформи для знайомства з простором закладу до бронювання."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
