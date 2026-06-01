import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Content Hub",
  description: "A modern platform for articles and resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-white/30">
        
        {/* Navigation Bar - Glassmorphism */}
        <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center">
              <img src="/logo.svg" alt="Colombia Tech" className="h-6 w-auto" />
            </Link>
            <nav className="flex gap-6 text-sm font-medium text-white/70">
              <Link href="/" className="hover:text-white transition-colors">Artículos</Link>
              <Link href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Recursos</Link>
              <Link href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Videos</Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 max-w-5xl mx-auto w-full px-6 pt-28 pb-12">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/10 mt-auto py-8 text-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} Colombia Tech. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
