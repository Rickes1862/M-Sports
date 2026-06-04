/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Aanbod from './components/Aanbod';
import Rooster from './components/Rooster';
import Tarieven from './components/Tarieven';
import Reviews from './components/Reviews';
import OverOns from './components/OverOns';
import Contact from './components/Contact';
import BookingModal from './components/BookingModal';
import WhatsappButton from './components/WhatsappButton';
import { ALKMAAR_SEO_NAP } from './data';
import { Flame, Star, Sparkles, MapPin, Phone } from 'lucide-react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedClassId, setPreSelectedClassId] = useState<string | null>(null);

  const handleOpenBooking = (classId: string | null) => {
    setPreSelectedClassId(classId);
    setIsBookingOpen(true);
  };

  return (
    <div className="bg-neutral-950 min-h-screen text-white antialiased font-sans selection:bg-red-650 selection:text-white">
      
      {/* Top Special Banner Announcement */}
      <div className="bg-gradient-to-r from-red-700 via-red-600 to-amber-600 text-white text-center py-2 px-4 text-[10.5px] uppercase font-black tracking-widest z-50 relative flex items-center justify-center gap-1.5 shadow">
        <Flame size={12} className="animate-pulse fill-current text-yellow-300" />
        <span>ACTIE: Schrijf je deze week in en betaal €0,- inschrijfkosten! + Ontvang gratis bandages 🥊</span>
        <button
          onClick={() => handleOpenBooking(null)}
          className="bg-white text-red-700 font-extrabold px-2 py-0.5 rounded text-[9.5px] tracking-normal hover:bg-neutral-100 transition-colors hidden sm:inline-block"
        >
          Profiteer Nu
        </button>
      </div>

      {/* Sticky top Navigation bar link */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* Hero Header with dynamic above-the-fold CTA */}
      <Hero onOpenBooking={handleOpenBooking} />

      {/* Main Core Sitemap Contents layout pages */}
      <main>
        {/* Class portfolio */}
        <Aanbod onOpenBooking={handleOpenBooking} />

        {/* Schedule calendars */}
        <Rooster onOpenBooking={handleOpenBooking} />

        {/* Membership Prices */}
        <Tarieven onOpenBooking={handleOpenBooking} />

        {/* Testimonial proofs */}
        <Reviews />

        {/* Coaches Profiles */}
        <OverOns />

        {/* Local NAP coordinates and direct message form */}
        <Contact />
      </main>

      {/* Local SEO Footer containing NAP on every single page node */}
      <footer className="bg-neutral-980 border-t border-neutral-900 py-12 px-4 md:px-8 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Logo & Slogan Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center font-black text-lg italic text-white tracking-widest">
                M
              </div>
              <span className="font-extrabold text-white tracking-tight uppercase">M-SPORTS</span>
            </div>
            <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
              M-Sports Kickboxing Alkmaar is dé plek voor actieve Alkmaarders die in een veilige, familiaire en respectvolle sfeer willen kickboksen of conditie trainen.
            </p>
          </div>

          {/* Quick link actions */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-neutral-400">Snelle Toegang</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-neutral-500 font-semibold">
              <a href="#aanbod" className="hover:text-red-500 transition-colors">&rarr; Ons Aanbod</a>
              <a href="#rooster" className="hover:text-red-500 transition-colors">&rarr; Lesrooster</a>
              <a href="#tarieven" className="hover:text-red-500 transition-colors">&rarr; Tarieven</a>
              <a href="#over-ons" className="hover:text-red-500 transition-colors">&rarr; Over Ons</a>
              <a href="#contact" className="hover:text-red-500 transition-colors">&rarr; Contact</a>
              <button onClick={() => handleOpenBooking(null)} className="text-left hover:text-red-500 transition-colors uppercase text-[10px] font-mono font-bold text-red-500">
                &rarr; Boek Proefles
              </button>
            </div>
          </div>

          {/* Footer NAP Address listing */}
          <div className="space-y-3 text-xs">
            <h4 className="text-xs font-mono font-bold uppercase text-neutral-400">Verifieerbare Adres (NAP)</h4>
            <div className="space-y-2 text-neutral-550 leading-relaxed font-medium">
              <p className="flex items-start gap-2">
                <MapPin size={14} className="text-neutral-500 mt-0.5 shrink-0" />
                <span>
                  <strong>{ALKMAAR_SEO_NAP.name}</strong><br />
                  {ALKMAAR_SEO_NAP.address}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-neutral-500 shrink-0" />
                <span>Lokaal Contact: {ALKMAAR_SEO_NAP.phone}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Legal copyrights */}
        <div className="max-w-7xl mx-auto border-t border-neutral-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-600 gap-4">
          <p>© 2026 M-Sports Kickboxing Alkmaar. Alle rechten voorbehouden.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-neutral-400 transition-colors">Privacybeleid</a>
            <span>•</span>
            <a href="#voorwaarden" className="hover:text-neutral-400 transition-colors font-semibold">Algemene Voorwaarden</a>
          </div>
        </div>
      </footer>

      {/* Responsive interactive Booking dialog */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedClassId={preSelectedClassId}
      />

      {/* Floating active WhatsApp Support panel widget */}
      <WhatsappButton />

    </div>
  );
}

