import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Author Copilot - AI Audiobook Generator",
  description:
    "AI Powered Multilingual Audiobook Generator. Generate stories, rewrite them, translate to multiple languages, and create audio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
