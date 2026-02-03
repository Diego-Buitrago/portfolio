import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Diego Buitrago | Full Stack Developer",
    template: "%s | Diego Buitrago",
  },
  description:
    "Desarrollador Full Stack especializado en React, Next.js y Node.js. Disponible para oportunidades laborales y proyectos freelance.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Freelance",
    "Desarrollador Web",
  ],
  authors: [{ name: "Diego Buitrago" }],
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Diego Buitrago | Portfolio",
    title: "Diego Buitrago | Full Stack Developer",
    description:
      "Desarrollador Full Stack especializado en React, Next.js y Node.js. Disponible para oportunidades laborales y proyectos freelance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diego Buitrago | Full Stack Developer",
    description:
      "Desarrollador Full Stack especializado en React, Next.js y Node.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="mx-auto min-h-[calc(100vh-160px)] max-w-5xl px-6 py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
