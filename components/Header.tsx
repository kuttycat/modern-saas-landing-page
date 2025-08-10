"use client";

import Link from "next/link";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-purple-500 bg-gradient-to-r from-black via-gray-900 to-gray-800 shadow-[0_0_20px_rgba(168,85,247,0.5)] backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          ADmyBRAND
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center space-x-8 text-gray-300 font-medium">
          <Link href="#features" className="hover:text-purple-300 transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-purple-300 transition-colors">Pricing</Link>
          <Link href="#testimonials" className="hover:text-purple-300 transition-colors">Testimonials</Link>
          <Link href="#faq" className="hover:text-purple-300 transition-colors">FAQ</Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden sm:block">
          <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.7)] text-white">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
