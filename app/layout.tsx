import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Ahmed Elfar | Digital Marketing Strategist",
  description:
    "Strategic digital marketing specialist weaving data-driven storytelling, immersive experiences, and growth campaigns. Explore Ahmed Elfar's blueprint for extraordinary brand presence.",
  metadataBase: new URL("https://agentic-f827aecb.vercel.app"),
  openGraph: {
    title: "Ahmed Elfar | Digital Marketing Strategist",
    description:
      "Strategic digital marketing specialist weaving data-driven storytelling, immersive experiences, and growth campaigns.",
    url: "https://agentic-f827aecb.vercel.app",
    siteName: "Ahmed Elfar Portfolio",
    locale: "en_US",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
