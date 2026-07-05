"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Helper to close menu when a link is clicked
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="w-full border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
              <Image src="/logo.png" alt="FK Consultancy Logo" width={48} height={48} className="rounded-md" />
              <span className="text-xl md:text-2xl font-bold tracking-tighter text-slate-900 hidden sm:block">
                FK Consultancy<span className="text-brand-green">.</span>
              </span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="/" className="text-slate-600 hover:text-brand-green px-3 py-2 rounded-md text-base font-semibold transition-colors">
                Home
              </Link>
              <Link href="/jobs" className="text-slate-600 hover:text-brand-green px-3 py-2 rounded-md text-base font-semibold transition-colors">
                Jobs
              </Link>
              <Link href="/services" className="text-slate-600 hover:text-brand-green px-3 py-2 rounded-md text-base font-semibold transition-colors">
                Services
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-brand-green px-3 py-2 rounded-md text-base font-semibold transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-slate-600 hover:text-brand-green px-3 py-2 rounded-md text-base font-semibold transition-colors">
                Contact
              </Link>
              <Link href="https://wa.me/919873206339" target="_blank" rel="noopener noreferrer" className="bg-brand-green hover:bg-brand-green-hover text-white px-5 py-2.5 rounded-full text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-green/20">
                WhatsApp Us
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={toggleMenu}
              className="text-slate-900 hover:text-brand-green focus:outline-none p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col space-y-2 shadow-inner">
              <Link href="/" onClick={closeMenu} className="text-slate-800 hover:text-brand-green hover:bg-slate-50 block px-4 py-3 rounded-xl text-lg font-semibold transition-colors">
                Home
              </Link>
              <Link href="/jobs" onClick={closeMenu} className="text-slate-800 hover:text-brand-green hover:bg-slate-50 block px-4 py-3 rounded-xl text-lg font-semibold transition-colors">
                Jobs
              </Link>
              <Link href="/services" onClick={closeMenu} className="text-slate-800 hover:text-brand-green hover:bg-slate-50 block px-4 py-3 rounded-xl text-lg font-semibold transition-colors">
                Services
              </Link>
              <Link href="/about" onClick={closeMenu} className="text-slate-800 hover:text-brand-green hover:bg-slate-50 block px-4 py-3 rounded-xl text-lg font-semibold transition-colors">
                About
              </Link>
              <Link href="/contact" onClick={closeMenu} className="text-slate-800 hover:text-brand-green hover:bg-slate-50 block px-4 py-3 rounded-xl text-lg font-semibold transition-colors">
                Contact
              </Link>
              <div className="pt-4 pb-2 px-4">
                <Link href="https://wa.me/919873206339" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="w-full flex justify-center items-center bg-brand-green hover:bg-brand-green-hover text-white px-4 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-brand-green/20">
                  WhatsApp Us
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
