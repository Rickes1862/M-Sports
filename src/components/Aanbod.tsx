/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Target, Shield, Heart, Trophy, Zap, Users, Sparkles, Smile } from 'lucide-react';
import { CLASSES } from '../data';

interface AanbodProps {
  onOpenBooking: (classId: string | null) => void;
}

export default function Aanbod({ onOpenBooking }: AanbodProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const lessons = [
    {
      title: 'Zaktraining Conditie',
      tagline: 'Lawaai, energie en calorieën vlammen!',
      description: 'Dé ideale workout als je in hoog tempo vet wilt verbranden, stress wilt ontladen en je boksconditie wilt opkrikken, zonder dat er fysiek contact (geen sparren of stoten op het hoofd) bij komt kijken.',
      benefits: ['Conditie-boost', '100% veilig (geen sparren)', 'Stress ontladen', 'Geschikt voor beginners'],
      icon: <Target className="text-red-500" size={24} />,
      classId: 'ma-2', // Zaktraining Maandag
      intensity: 'Heel Hoog Mode 🔥🔥🔥'
    },
    {
      title: 'Regular Kickboksen',
      tagline: 'Techniek, dynamiek en pure passie',
      description: 'Leer de authentieke combinaties, stoot- en traptechnieken, afweren en voetenwerk. In deze recreatieve groep train je met respect voor de partner, zodat je veilig de fijne kneepjes van de sport onder de knie krijgt.',
      benefits: ['Echte combinaties', 'Samenwerking & Pads', 'Zelfverdediging', 'Gefocuste techniek'],
      icon: <Zap className="text-red-500" size={24} />,
      classId: 'ma-3', // Kickboksen Recreant Maandag
      intensity: 'Gemiddeld t/m Hoog 🥊🥊'
    },
    {
      title: 'Jeugdkickboksen',
      tagline: 'Zelfvertrouwen, respect en vriendschap',
      description: 'Speciaal ontwikkeld voor kinderen van 8 t/m 14 jaar. We combineren functionele motorische boksspelletjes met discipline, focus en sociale weerbaarheid. Plezier en veiligheid staan hier op nummer één.',
      benefits: ['Sociale weerbaarheid', 'Betere coördinatie', 'Plezier & Discipline', 'Begeleid door jeugdcoaches'],
      icon: <Users className="text-red-500" size={24} />,
      classId: 'ma-1', // Jeugdboksen Maandag
      intensity: 'Speels & Actief ⚡✨'
    },
    {
      title: 'Dames-Only Kickboksen',
      tagline: 'Samen sterker in een veilige groep',
      description: 'Zonder drempels trainen in een gezellige, exclusieve vrouwengroep onder leiding van trainer Sarah. Perfect gefocust op conditie, billen/benen-toning en kickboks-techniek zonder intimiderende sfeer.',
      benefits: ['Exclusieve vrouwengroep', 'Focus op buik/benen', 'Cardio & Weerbaarheid', 'Fijne drempelloze sfeer'],
      icon: <Heart className="text-red-500" size={24} />,
      classId: 'di-1', // Dames Only Dinsdag
      intensity: 'Cardio & Fun 💥🌸'
    },
    {
      title: '1-on-1 Personal Training',
      tagline: 'Maximale vooruitgang, persoonlijke focus',
      description: 'Wil je in recordtempo techniek beheersen of afvallen? Met onze individuele coaching sessies van Marc of Ryan krijg je 100% gepersonaliseerd advies over houding, kracht en kickbokstechniek.',
      benefits: ['Uiterste precisie', 'Voedingsadvies optie', 'Flexibel inplannen', 'Focus op jouw doelen'],
      icon: <Trophy className="text-red-500" size={24} />,
      classId: 'za-2', // PT Zaterdag
      intensity: 'Elite Maatwerk ⭐👑'
    }
  ];

  return (
    <section id="aanbod" className="py-20 bg-neutral-900 border-t border-b border-neutral-850 font-sans relative">
      <div className="absolute top-10 left-10 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-red-500 font-extrabold tracking-widest uppercase border border-red-900/40 bg-red-950/20 px-3 py-1 rounded-full">
            ONS TRAININGS-AANBOD
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
            KIES JOUW STIJL & BEREIK JE DOELEN
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Bij M-Sports Alkmaar draait het om jouw progressie en plezier. Welk uur je ook kiest, je traint onder professionele begeleiding in een veilige gym.
          </p>
        </div>

        {/* Lessons Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson, idx) => (
            <div
              key={lesson.title}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`relative bg-neutral-950 border rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 transform ${
                hoveredCard === idx 
                  ? 'border-red-650 shadow-2xl scale-[1.02] -translate-y-1 bg-neutral-950/90' 
                  : 'border-neutral-850'
              }`}
            >
              <div>
                {/* Visual Header / Icons */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center">
                    {lesson.icon}
                  </div>
                  <span className="text-[9px] font-mono font-bold uppercase py-1 px-2.5 bg-neutral-905 border border-neutral-800 text-neutral-400 rounded-full">
                    {lesson.intensity}
                  </span>
                </div>

                {/* Info titles */}
                <h3 className="text-xl font-black text-white uppercase tracking-tight">
                  {lesson.title}
                </h3>
                <p className="text-xs font-mono text-red-400 font-semibold mt-1">
                  {lesson.tagline}
                </p>

                {/* Body details */}
                <p className="text-xs text-neutral-400 mt-3 leading-relaxed">
                  {lesson.description}
                </p>

                {/* Key Points list */}
                <div className="my-5 space-y-2 border-t border-neutral-900 pt-4">
                  {lesson.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-xs text-neutral-300 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenBooking(lesson.classId)}
                className={`w-full text-center text-[11px] font-black uppercase tracking-wider py-3 px-4 rounded-xl transition-all ${
                  hoveredCard === idx
                    ? 'bg-red-600 text-white shadow-lg shadow-red-950/20'
                    : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-850 border border-neutral-800'
                }`}
              >
                Start met proefles &rarr;
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic conversion nudge bar */}
        <div className="mt-16 bg-neutral-950 border border-neutral-850 p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-32 h-1 bg-gradient-to-r from-red-600 to-transparent" />
          
          <div className="text-left space-y-1.5 z-10">
            <h4 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
              <Sparkles className="text-yellow-400 fill-current animate-pulse" size={18} />
              Geen eigen materialen? Geen probleem!
            </h4>
            <p className="text-xs text-neutral-400 max-w-xl">
              Tijdens je gratis proefles voorzien wij jou van een schone set kickbokshandschoenen en scheenbeschermers. Je hoeft alleen een sportbroek en handdoek mee te nemen.
            </p>
          </div>

          <button
            onClick={() => onOpenBooking(null)}
            className="bg-red-660 hover:bg-red-700 text-white font-black uppercase tracking-wider text-xs px-6 py-3.5 rounded-xl transition-all shrink-0 hover:scale-[1.02] active:scale-[0.98]"
          >
            Gratis Proefles Boeken!
          </button>
        </div>

      </div>
    </section>
  );
}
