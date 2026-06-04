/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Flame, ShieldAlert, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenBooking: (classId: string | null) => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Aanbod', href: '#aanbod' },
    { label: 'Rooster', href: '#rooster' },
    { label: 'Tarieven', href: '#tarieven' },
    { label: 'Over Ons', href: '#over-ons' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-neutral-950/95 border-b border-neutral-850 py-3 backdrop-blur-md shadow-lg shadow-black/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center font-black text-xl italic text-white tracking-widest transform -skew-x-12 transition-all group-hover:bg-red-700">
              M
            </div>
            <div className="flex flex-col font-sans">
              <span className="font-extrabold text-base md:text-lg text-white leading-none tracking-tight uppercase">
                M-SPORTS
              </span>
              <span className="font-mono text-[9px] md:text-[10px] text-red-500 font-bold tracking-widest uppercase mt-0.5 leading-none">
                Kickboxing Alkmaar
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8 font-sans">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-neutral-300 hover:text-red-500 text-xs uppercase font-bold tracking-wider transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4 font-sans">
            <a
              href="tel:0612345678"
              className="text-xs font-mono font-bold text-neutral-400 hover:text-white transition-colors"
            >
              Alsnog vragen? Bel ons!
            </a>
            <button
              onClick={() => onOpenBooking(null)}
              className="bg-red-650 hover:bg-red-700 text-white font-black uppercase text-xs tracking-wider px-5 py-2.5 rounded-xl transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center gap-1.5 shadow-md shadow-red-950/20"
            >
              <Zap size={14} className="fill-current text-yellow-400 animate-pulse" />
              Gratis Proefles
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => onOpenBooking(null)}
              className="bg-red-600 text-white font-bold uppercase text-[10px] tracking-wider px-3 py-2 rounded-lg transition-transform"
            >
              Proefles
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white bg-neutral-900 border border-neutral-800 p-2 rounded-lg"
              aria-label="Schakel menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Slide Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[65px] bg-neutral-950/98 z-30 font-sans md:hidden px-6 py-8 flex flex-col justify-between border-t border-neutral-900"
          >
            {/* Nav list */}
            <div className="space-y-6">
              <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Navigatie</p>
              <nav className="flex flex-col gap-5">
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-white hover:text-red-500 text-base font-black uppercase tracking-wide border-b border-neutral-900 pb-2 flex items-center justify-between group"
                  >
                    <span>{item.label}</span>
                    <span className="text-red-500 font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">&rarr;</span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Bottom Callout in mobile drawer */}
            <div className="space-y-4">
              <div className="bg-neutral-900 p-4 border border-neutral-850 rounded-xl">
                <span className="text-[9px] font-mono text-red-500 font-extrabold uppercase tracking-widest">M-Sports Alkmaar</span>
                <p className="text-xs text-neutral-300 mt-1 font-medium">Beleef de beste kickbokslessen en start met een gratis proefles!</p>
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking(null);
                }}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-wider py-3.5 rounded-xl text-center text-xs transition-colors shadow-lg"
              >
                Gratis Proefles Claimen
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
