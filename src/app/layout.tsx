import type { Metadata } from "next";
import { ThemeProvider } from "@/features/theme/context/ThemeContext";
import { ThemeSelector } from "@/features/theme/components/ThemeSelector";
import { Header } from "@/features/navigation/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aura Residence | Modern Real Estate Starter Kit",
  description: "A premium open-source real estate starter UI kit built with Next.js, TypeScript, and Core Vanilla CSS. WCAG AAA accessible and fully responsive.",
  keywords: "real estate, starter kit, UI kit, open source, accessibility, WCAG AAA, Next.js, TypeScript, CSS Modules",
  authors: [{ name: "Antigravity Development Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {/* Skip link for WCAG AAA Accessibility */}
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          
          {/* Sticky global navigation header */}
          <Header />
          
          {children}
          
          {/* Floating theme swapper settings widget */}
          <ThemeSelector />
        </ThemeProvider>
      </body>
    </html>
  );
}
