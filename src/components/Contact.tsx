/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Check, Sparkles, AlertCircle } from 'lucide-react';
import { ALKMAAR_SEO_NAP } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Vraag over proefles');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 bg-neutral-950 font-sans relative">
      <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-red-650/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-red-500 font-extrabold tracking-widest uppercase border border-red-900/40 bg-red-950/20 px-3 py-1 rounded-full">
            NEEM CONTACT OP
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
            KOM LANGS BIJ M-SPORTS ALKMAAR
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Wil je langskomen voor een rondleiding of heb je een specifieke vraag? Onze gym is uitstekend bereikbaar met de auto (gratis parkeren) en het openbaar vervoer.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Coordinates & Interactive Route (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* NAP Info card */}
            <div className="bg-neutral-900 border border-neutral-850 p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              <div className="space-y-4">
                <span className="text-[9px] font-mono text-red-500 font-extrabold uppercase tracking-widest">
                  LOCATIE GEGEVENS (NAP)
                </span>
                
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="text-red-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="text-xs font-mono text-neutral-500 uppercase block">Adres</span>
                    <p className="text-xs font-bold text-neutral-200 mt-0.5">
                      {ALKMAAR_SEO_NAP.address}
                    </p>
                    <span className="text-[10px] text-neutral-500 block mt-1">
                      🚗 {ALKMAAR_SEO_NAP.parking}
                    </span>
                  </div>
                </div>

                {/* Contact phone/email */}
                <div className="flex items-start gap-3">
                  <Phone className="text-red-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="text-xs font-mono text-neutral-500 uppercase block">Telefoon</span>
                    <a href={`tel:${ALKMAAR_SEO_NAP.phone}`} className="text-xs font-bold text-neutral-200 hover:text-red-500 transition-colors block mt-0.5">
                      {ALKMAAR_SEO_NAP.phone}
                    </a>
                  </div>
                </div>

                {/* Email address */}
                <div className="flex items-start gap-3">
                  <Mail className="text-red-500 shrink-0 mt-0.5" size={16} />
                  <div>
                    <span className="text-xs font-mono text-neutral-500 uppercase block">E-mail</span>
                    <a href={`mailto:${ALKMAAR_SEO_NAP.email}`} className="text-xs font-bold text-neutral-200 hover:text-red-500 transition-colors block mt-0.5">
                      {ALKMAAR_SEO_NAP.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Gym Operating Hours */}
              <div className="space-y-4 md:border-l md:border-neutral-850 md:pl-6">
                <span className="text-[9px] font-mono text-red-500 font-extrabold uppercase tracking-widest">
                  OPENINGSTIJDEN
                </span>
                <div className="space-y-3.5 text-xs text-neutral-300 font-medium">
                  {ALKMAAR_SEO_NAP.hours.map((hr) => (
                    <div key={hr.days} className="flex justify-between md:flex-col lg:flex-row items-baseline gap-2">
                      <span className="text-neutral-400 font-semibold">{hr.days}</span>
                      <span className="font-mono text-red-400 font-bold">{hr.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps Interactive vector mockup */}
            <div className="bg-neutral-900 border border-neutral-850 p-4 rounded-2xl overflow-hidden relative">
              <div className="mb-3 flex items-center justify-between text-xs font-mono">
                <span className="text-[10px] text-neutral-400 font-bold uppercase flex items-center gap-1.5">
                  <MapPin size={12} className="text-red-500" />
                  REISROUTE ALKMAAR NOORD / CENTRUM
                </span>
                <span className="bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800 text-[9px] text-neutral-500 font-bold">
                  ★ Bergerweg 120
                </span>
              </div>

              {/* Styled clean mini grid drawing Alkmaar route */}
              <div className="h-44 bg-neutral-950 border border-neutral-850 rounded-xl relative overflow-hidden flex items-center justify-center">
                
                {/* Graphic route lines */}
                <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid Roads */}
                  <line x1="10%" y1="0%" x2="10%" y2="100%" stroke="#333" strokeWidth="8" />
                  <line x1="85%" y1="0%" x2="85%" y2="100%" stroke="#333" strokeWidth="12" />
                  <line x1="0%" y1="40%" x2="100%" y2="40%" stroke="#333" strokeWidth="14" />
                  
                  {/* Train Line */}
                  <line x1="0%" y1="85%" x2="100%" y2="85%" stroke="#666" strokeWidth="2" strokeDasharray="5,5" />
                  
                  {/* Label guides */}
                  <text x="15%" y="30%" fill="#444" fontSize="9" fontFamily="monospace">N9 (Ring Alkmaar)</text>
                  <text x="50%" y="80%" fill="#444" fontSize="9" fontFamily="monospace">Spoorlijn Alkmaar Centraal</text>
                  <text x="65%" y="20%" fill="#444" fontSize="9" fontFamily="monospace">Bergerweg</text>
                </svg>

                {/* Alkmaar Centraal Station marker badge */}
                <div className="absolute bottom-6 left-8 bg-neutral-900 border border-neutral-850 py-1 px-2.5 rounded-lg text-[9px] font-mono text-neutral-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-neutral-500 rounded-full" />
                  <span>Station (4 min lopen)</span>
                </div>

                {/* Bergerweg Ring Junction marker */}
                <div className="absolute top-6 right-10 bg-neutral-900 border border-neutral-850 py-1 px-2 rounded-lg text-[9px] font-mono text-neutral-400">
                  <span>Snelweg N9 / Ring</span>
                </div>

                {/* M-Sports Gym Pulse Badge */}
                <div className="absolute top-1/3 left-[48%] -translate-y-1/2 -translate-x-1/2 flex flex-col items-center">
                  {/* Pulse Ring */}
                  <span className="relative flex h-8 w-8">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-60"></span>
                    <span className="relative inline-flex rounded-full h-8 w-8 bg-red-600 border border-white/20 items-center justify-center font-black text-xs text-white skew-x-[-8deg] italic">
                      M
                    </span>
                  </span>
                  
                  <div className="bg-red-950 border border-red-500 py-1 px-2.5 rounded shadow-lg text-[10px] font-bold text-white uppercase tracking-wider mt-2 whitespace-nowrap">
                    M-Sports Gym! 🥊
                  </div>
                </div>

              </div>

              {/* Quick instructions indicator */}
              <div className="mt-2 text-right">
                <span className="text-[9.5px] font-mono text-neutral-500">
                  Tip: Direct tegenover de Bergerweg bushalte.
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Callback Message Form (5 cols) */}
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-850 p-6 rounded-2xl relative">
            <h3 className="text-base font-black text-white uppercase tracking-tight mb-4 flex items-center gap-2">
              <MessageSquare size={16} className="text-red-500 shrink-0" />
              STUUR EEN QUICK BERICHT
            </h3>

            {isSubmitted ? (
              <div className="text-center py-10">
                <div className="w-12 h-12 bg-emerald-950 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <Check size={20} />
                </div>
                <h4 className="text-sm font-bold text-white uppercase">Vraag ontvangen!</h4>
                <p className="text-xs text-neutral-400 mt-1 max-w-xs mx-auto">
                  Bedankt voor je bericht. We reageren binnen enkele uren telefonisch of per mail om je te helpen.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 border border-neutral-800 hover:bg-neutral-850 text-neutral-300 py-1.5 px-4 rounded-xl text-xs font-mono uppercase"
                >
                  Nieuw bericht sturen
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Naam
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="bijv. Dennis"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    E-mailadres
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="bijv. dennis@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>

                {/* Goal Subject */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Onderwerp
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-600 transition-colors"
                  >
                    <option value="Vraag over proefles">Vraag over proefles</option>
                    <option value="Abonnementen & Prijzen">Abonnementen & Prijzen</option>
                    <option value="Bedrijfs- of Groepsuitje">Bedrijfs- of Groepsuitje</option>
                    <option value="Personal Training Advies">Personal Training Advies</option>
                  </select>
                </div>

                {/* Message input */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Jouw Vraag
                  </label>
                  <textarea
                    required
                    placeholder="Typ hier je vraag, we beantwoorden m vlug..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-red-650 hover:bg-red-700 text-white font-black uppercase tracking-wider py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  {isLoading ? 'Bezig met versturen...' : 'Bericht Verzenden'}
                  <Send size={12} />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
