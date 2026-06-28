import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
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
  title: "Mahipas A Renush | Senior Frontend Engineer",
  description: "9+ years building enterprise React applications. UI Platform Architect specializing in Design Systems, Micro-Frontends, and AI integrations.",
  keywords: ["Frontend Engineer", "React", "TypeScript", "Next.js", "Design Systems"],
  authors: [{ name: "Mahipas A Renush" }],
  openGraph: {
    title: "Mahipas A Renush | Senior Frontend Engineer",
    description: "Portfolio showcasing enterprise-scale UI architecture",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inline script to prevent flash of wrong theme
  const themeScript = `
    (function() {
      const stored = localStorage.getItem('theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = stored === 'dark' || (!stored && systemDark);
      document.documentElement.classList.add(isDark ? 'dark' : 'light');
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
