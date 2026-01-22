import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clark Kent - Journalist",
  description: "CV en ligne de Clark Kent, journaliste au Daily Planet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
