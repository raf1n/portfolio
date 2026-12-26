import type React from "react";
import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { siteUrl } from "@/lib/site";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rahim Uddin Rafin - Software Engineer",
  description:
    "Full-stack software engineer in Bangladesh. APIs, queues and databases, and the web apps on top of them.",
};

// Runs before the first paint, so a saved light theme does not flash dark.
const themeScript = `try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.classList.replace("dark","light")}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Rahim Uddin Rafin",
              url: siteUrl,
              jobTitle: "Software Engineer",
              sameAs: [
                "https://github.com/raf1n",
                "https://www.linkedin.com/in/rahimuddinrafin00",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${plexSans.variable} ${plexMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
