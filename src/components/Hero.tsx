/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Star, Flame, Trophy, Play, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onOpenBooking: (classId: string | null) => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const [punchCount, setPunchCount] = useState(0);
  const [activePunchText, setActivePunchText] = useState<string | null>(null);
  const [isPunching, setIsPunching] = useState(false);
  const [activeMembers, setActiveMembers] = useState(384);

  // Slowly increment active members to simulate a live active gym
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMembers(prev => prev + (Math.random() > 0.7 ? 1 : 0));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const punchQuotes = [
    'BOEM! +15% Uithoudingsvermogen 📈',
    'POW! Vetverbranding actief 🔥',
    'KETS! Spieropbouw gestart 💪',
    'OSU! Zelfvertrouwen gegroeid 🧠',
    'BAM! Stressniveau gedaald 🧘',
    'RAAK! Techniek aangescherpt 🥊'
  ];

  const handlePunch = () => {
    setPunchCount(prev => prev + 1);
    setIsPunching(true);
    const quote = punchQuotes[Math.floor(Math.random() * punchQuotes.length)];
    setActivePunchText(quote);
    
    setTimeout(() => {
      setIsPunching(false);
    }, 180);

    // Timeout to hide text
    setTimeout(() => {
      setActivePunchText(null);
    }, 1800);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-neutral-950 text-white overflow-hidden pt-28 pb-16 font-sans">
      
      {/* Background athletic elements & textures */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.15),transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.05),transparent_40%)] pointer-events-none" />
      
      {/* Grid background mask */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Conversion Copy (6 cols) */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          {/* Social Proof badge above the header */}
          <div className="inline-flex flex-wrap items-center gap-2 bg-neutral-905 border border-neutral-850 py-1.5 px-3 rounded-full w-fit">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} className="fill-current" />
              ))}
            </div>
            <span className="text-[10px] md:text-xs font-mono font-bold text-neutral-300">
              4.9/5 op Google • Alkmaar&apos;s Meest Gezellige Boksschool
            </span>
          </div>

          {/* Main Title according to Phase 3: "Word de fitste versie van jezelf bij M-Sports Kickboxing Alkmaar" */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black uppercase leading-[1.05] tracking-tight text-white select-none">
            WORD DE <span className="text-red-500 underline decoration-red-650 decoration-wavy decoration-2">FITSTE</span> EN{' '}
            <span className="text-red-500">STERKSTE</span> VERSIE VAN JEZELF
          </h1>

          {/* Subtitle */}
          <h2 className="text-sm md:text-base text-neutral-400 font-medium max-w-xl leading-relaxed">
            Beginners, dames en jeugd bouwen bij <strong>M-Sports Kickboxing Alkmaar</strong> aan hun conditie, zelfvertrouwen en bokstechniek in een veilige en laagdrempelige omgeving. Professionele begeleiding zonder drempels.
          </h2>

          {/* Core Benefit points checklist above the fold */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs md:text-sm text-neutral-300 font-medium pt-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-red-500 shrink-0" />
              <span>Gratis bokshandschoenen leenmateriaal</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-red-500 shrink-0" />
              <span>Damesgroepen & Jeugdtrainingen</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-red-500 shrink-0" />
              <span>Ervaren, gediplomeerde sportcoaches</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-red-500 shrink-0" />
              <span>Gezellige, familiaire Alkmaarse sfeer</span>
            </div>
          </div>

          {/* Call To Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 font-sans">
            <button
              onClick={() => onOpenBooking(null)}
              className="bg-red-660 hover:bg-red-700 text-white font-black uppercase tracking-wider text-xs md:text-sm px-8 py-4 rounded-xl transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-red-950/40 border border-red-500/25 cursor-pointer"
            >
              <Flame size={18} className="fill-current text-yellow-400 animate-pulse" />
              START GRATIS PROEFLES
              <ArrowRight size={16} />
            </button>
            
            <a
              href="#rooster"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('rooster')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border border-neutral-800 hover:bg-neutral-900 border-neutral-750 text-neutral-200 font-bold text-xs md:text-sm px-6 py-4 rounded-xl transition-all text-center flex items-center justify-center gap-2"
            >
              Bekijk Lesrooster
            </a>
          </div>

          {/* Live gym occupancy stats ticker */}
          <div className="flex items-center gap-6 pt-4 text-xs font-mono text-neutral-500 border-t border-neutral-900/40 w-fit">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span><strong>{activeMembers} Alkmaarders</strong> gingen je voor</span>
            </div>
            <div className="flex items-center gap-1">
              <Trophy size={14} className="text-yellow-500" />
              <span>Geen inschrijfgeld deze week</span>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic Interactive CSS Boxing Ring & Punchbag (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          
          {/* Main Visual: Punching Bag Interactive Simulation */}
          <div className="relative bg-neutral-900/50 border border-neutral-850 rounded-3xl p-6 w-full max-w-[340px] md:max-w-md h-[420px] flex flex-col justify-between items-center shadow-2xl backdrop-blur-sm overflow-hidden select-none">
            
            {/* Visual glow backdrop for bag */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Simulated Timer Header */}
            <div className="w-full flex items-center justify-between border-b border-neutral-800 pb-3 text-[10px] font-mono text-neutral-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span>M-SPORTS RING: ROND 1</span>
              </div>
              <span className="text-red-500 font-bold bg-neutral-950 px-2 py-0.5 rounded border border-neutral-850">01:42</span>
            </div>

            {/* Core interactive animation layer */}
            <div className="relative flex-1 w-full flex items-center justify-center">
              
              {/* Floating interactive notifications of punches */}
              <AnimatePresence>
                {activePunchText && (
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.8 }}
                    animate={{ opacity: 1, y: -45, scale: 1.1 }}
                    exit={{ opacity: 0, y: -80, scale: 0.9 }}
                    transition={{ type: 'spring', sharpness: 200 }}
                    className="absolute z-10 bg-red-600 border border-red-500 text-white font-extrabold text-xs md:text-sm px-3.5 py-1.5 rounded-full shadow-lg font-sans text-center pointer-events-none"
                    style={{ top: '35%' }}
                  >
                    {activePunchText}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Ceiling chain hanger */}
              <div className="absolute top-0 w-1.5 h-12 bg-gradient-to-b from-neutral-600 to-neutral-800 border-x border-neutral-900" />

              {/* The interactive Heavy punching bag */}
              <motion.div
                onClick={handlePunch}
                animate={isPunching ? { 
                  rotate: [0, -12, 10, -5, 3, 0],
                  x: [0, -8, 6, -3, 2, 0] 
                } : {}}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                className="w-16 h-48 bg-neutral-950 border-2 border-red-600/80 rounded-2xl cursor-pointer relative shadow-xl hover:border-red-500 flex flex-col justify-between py-4 group"
              >
                {/* Brand label on bag */}
                <div className="w-full text-center">
                  <span className="text-[10px] bg-red-600/25 border border-red-500/30 text-red-500 font-extrabold px-1 rounded uppercase font-mono italic">
                    M-SPORTS
                  </span>
                </div>

                {/* Training accent tape lines */}
                <div className="border-t border-b border-red-500/50 py-1 bg-red-950/10">
                  <div className="text-[8px] font-mono text-center text-neutral-400 uppercase tracking-widest font-bold">PUNCH HERE</div>
                </div>

                <div className="w-full text-center">
                  <span className="text-[9px] font-mono text-neutral-600 group-hover:text-red-400 transition-colors">OSŪ</span>
                </div>
              </motion.div>

              {/* Overlay Tip */}
              <div className="absolute bottom-3 text-center pointer-events-none">
                <span className="text-[10px] font-mono text-neutral-500 animate-pulse">
                  Tik gerust op de bokszak om energie te meten! 👇
                </span>
              </div>
            </div>

            {/* Bag Interactive Counters */}
            <div className="w-full bg-neutral-950/80 border border-neutral-850 p-2.5 rounded-2xl flex items-center justify-between text-xs font-mono">
              <div>
                <span className="text-[9px] text-neutral-500 block">DYNAMISCHE ENERGY</span>
                <span className="font-extrabold text-neutral-200">{punchCount * 12} Kcal verbrand</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-neutral-500 block">HIT COUNTER</span>
                <span className="font-extrabold text-red-500">{punchCount} stoten</span>
              </div>
            </div>

          </div>

          {/* Quick CTA to prompt trial after punching */}
          {punchCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-950/50 border border-red-800 text-red-300 text-[11px] font-medium py-1.5 px-4 rounded-full mt-3 text-center w-full max-w-xs cursor-pointer"
              onClick={() => onOpenBooking(null)}
            >
              Lekker bezig! Klaar voor het echte werk? <strong>Boek je les &rarr;</strong>
            </motion.div>
          )}

        </div>

      </div>

    </section>
  );
}
