import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://talbros-redesign-2026.vercel.app",
  ),
  title: {
    default: "Home | Talbros (Concept)",
    template: "%s | Talbros (Concept)",
  },
  description:
    "Explore Talbros Automotive Components Ltd., established in 1956, its divisions, product portfolio, joint ventures, investor information, and contact options.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="skip-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F26522] focus-visible:outline-offset-2"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <ScrollProgress />
        <Footer />
      </body>
    </html>
  );
}
