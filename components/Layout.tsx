import Link from 'next/link';
import React from 'react';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-900 text-white shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight hover:text-blue-200 transition-colors">
            🕊️ Terrie Loft
          </Link>
          <ul className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <li><Link href="/" className="hover:text-blue-200 transition-colors">Home</Link></li>
            <li><Link href="/birds" className="hover:text-blue-200 transition-colors">Birds</Link></li>
            <li><Link href="/breeding" className="hover:text-blue-200 transition-colors">Breeding</Link></li>
            <li><Link href="/about" className="hover:text-blue-200 transition-colors">About</Link></li>
            <li><Link href="/contact" className="hover:text-blue-200 transition-colors">Contact</Link></li>
          </ul>
          <div className="md:hidden">
            <Link href="/birds" className="text-sm font-medium hover:text-blue-200">Birds</Link>
          </div>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">&copy; {new Date().getFullYear()} Terrie Loft. All rights reserved.</p>
            <div className="flex gap-4 text-sm">
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
