import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://emiliano-bruzzone.dev"),
  title: "Emiliano Bruzzone | Full Stack Developer",
  description:
    "Full Stack Developer and Frontend Engineer specialized in Next.js, React, TypeScript, eCommerce, performance, AI automation and critical integrations.",
  keywords: [
    "Emiliano Bruzzone",
    "Full Stack Developer",
    "Frontend Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "PHP",
    "SQL",
    "AWS",
    "eCommerce",
    "OpenAI API",
  ],
  authors: [{ name: "Emiliano Bruzzone" }],
  creator: "Emiliano Bruzzone",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Emiliano Bruzzone | Full Stack Developer",
    description:
      "Premium portfolio for a full stack developer focused on scalable eCommerce platforms, performance, AI automation and business-critical integrations.",
    url: "https://emiliano-bruzzone.dev",
    siteName: "Emiliano Bruzzone Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emiliano Bruzzone | Full Stack Developer",
    description:
      "Next.js, React, TypeScript, Node.js, PHP, SQL, AWS, eCommerce and OpenAI API.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1120",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
