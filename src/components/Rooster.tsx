/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, User, Users, Flame, Info, Check, Filter } from 'lucide-react';
import { CLASSES } from '../data';
import { ClassItem } from '../types';

interface RoosterProps {
  onOpenBooking: (classId: string | null) => void;
}

export default function Rooster({ onOpenBooking }: RoosterProps) {
  const daysOfWeek = ['Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
  const [selectedDay, setSelectedDay] = useState<string>('Maandag');
  const [activeFilter, setActiveFilter] = useState<string>('alle');

  const filterOptions = [
    { label: 'Alle Lessen', value: 'alle' },
    { label: 'Zaktraining', value: 'zaktraining' },
    { label: 'Kickboksen', value: 'kickboksen' },
    { label: 'Jeugd', value: 'jeugd' },
    { label: 'Vrouwen / Dames', value: 'vrouwen' }
  ];

  // Filter CLASSES by selected day AND filter category
  const filteredClasses = CLASSES.filter((item) => {
    const matchesDay = item.day === selectedDay;
    if (!matchesDay) return false;
    
    if (activeFilter === 'alle') return true;
    if (activeFilter === 'zaktraining') return item.type === 'zaktraining';
    if (activeFilter === 'kickboksen') return item.type === 'kickboksen' || item.type === 'sparren';
    if (activeFilter === 'jeugd') return item.type === 'jeugd';
    if (activeFilter === 'vrouwen') return item.type === 'vrouwen';
    
    return true;
  });

  return (
    <section id="rooster" className="py-20 bg-neutral-950 font-sans relative">
      <div className="absolute top-1/2 right-0 w-48 h-48 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-mono text-red-500 font-extrabold tracking-widest uppercase border border-red-900/40 bg-red-950/20 px-3 py-1 rounded-full">
            ACTUEEL LESROOSTER
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
            KIES JOUW PERFECTE TRAININGSMOMENT
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Klik op een gewenst lesuur om je direct aan te melden voor een gratis proefles. De starttijden zijn stipt en we openen 15 minuten vooraf.
          </p>
        </div>

        {/* Level / Discipline Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 border-b border-neutral-900 pb-6">
          <span className="text-neutral-500 text-xs font-mono font-bold uppercase mr-2 flex items-center gap-1">
            <Filter size={12} /> Filter op type:
          </span>
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setActiveFilter(opt.value)}
              className={`text-xs font-bold uppercase px-4 py-2 rounded-xl transition-all border ${
                activeFilter === opt.value
                  ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-950/25'
                  : 'bg-neutral-900 text-neutral-400 border-neutral-850 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Day Selector (Mobile friendly horizontal swipe or grid tabs) */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-8">
          {daysOfWeek.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`relative py-3.5 px-2 rounded-xl transition-all font-sans overflow-hidden border ${
                selectedDay === day
                  ? 'bg-gradient-to-b from-neutral-900 to-neutral-950 text-white border-red-650'
                  : 'bg-neutral-905 text-neutral-400 border-neutral-900 hover:text-white'
              }`}
            >
              {selectedDay === day && (
                <div className="absolute top-0 left-0 w-full h-1 bg-red-600" />
              )}
              <span className="text-sm font-black uppercase tracking-tight block">
                {day.substring(0, 3)}
              </span>
              <span className="text-[9px] font-mono font-bold text-neutral-500 block uppercase mt-0.5">
                {day}
              </span>
            </button>
          ))}
        </div>

        {/* Daily Schedule Slots */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {filteredClasses.length > 0 ? (
            filteredClasses.map((item) => {
              // Custom badges depending on training type
              const isYouth = item.type === 'jeugd';
              const isWomen = item.type === 'vrouwen';
              const isBag = item.type === 'zaktraining';

              return (
                <div
                  key={item.id}
                  onClick={() => onOpenBooking(item.id)}
                  className="group bg-neutral-900 border border-neutral-850 rounded-2xl p-4 md:p-6 transition-all duration-200 hover:border-red-600 hover:bg-neutral-900/90 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 cursor-pointer relative overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 flex-1">
                    
                    {/* Time Segment */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-red-500">
                        <Clock size={16} />
                      </div>
                      <div>
                        <span className="text-sm font-mono font-black text-white block">
                          {item.time}
                        </span>
                        <span className="text-[10px] font-mono text-neutral-500 block uppercase">
                          DUUR: 60 MIN
                        </span>
                      </div>
                    </div>

                    {/* Class metadata */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-black text-white group-hover:text-red-400 transition-colors uppercase tracking-tight">
                          {item.name}
                        </h4>
                        
                        {/* Tags */}
                        {isYouth && (
                          <span className="bg-yellow-950/40 border border-yellow-800/40 text-yellow-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            Jeugd
                          </span>
                        )}
                        {isWomen && (
                          <span className="bg-pink-950/40 border border-pink-850 text-pink-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            Dames
                          </span>
                        )}
                        {isBag && (
                          <span className="bg-red-950/40 border border-red-800/50 text-red-400 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            No Sparring
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-xs text-neutral-400">
                        <span className="flex items-center gap-1">
                          <User size={12} className="text-neutral-500" />
                          Coach: {item.trainer}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users size={12} className="text-neutral-500" />
                          Niveau: {item.level}
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Right: Booking metrics and CTA */}
                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 border-t border-neutral-850 md:border-t-0 pt-3 md:pt-0">
                    <div>
                      {/* Spots left indicator */}
                      <div className="flex items-center gap-1.5 justify-end text-right">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-[11px] font-mono font-bold text-neutral-300">
                          Nog {item.spotsLeft} plekken!
                        </span>
                      </div>
                      <span className="text-[9px] font-mono text-neutral-500 block text-right mt-0.5 uppercase">
                        van {item.capacity} max capaciteit
                      </span>
                    </div>

                    <button
                      type="button"
                      className="bg-neutral-950 group-hover:bg-red-600 text-white font-bold group-hover:text-white uppercase text-[10px] tracking-wider px-4 py-2 rounded-xl border border-neutral-800 group-hover:border-red-650 transition-all flex items-center gap-1.5"
                    >
                      Boek Proefles
                      <span className="text-red-500 group-hover:text-white">&rarr;</span>
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-neutral-900 border border-neutral-850 rounded-2xl">
              <span className="text-neutral-500 font-mono text-sm block">Geen groepslessen in deze categorie</span>
              <p className="text-xs text-neutral-400 mt-1">We verzorgen wel personal training sessies op deze dag.</p>
              <button
                onClick={() => onOpenBooking(null)}
                className="mt-4 bg-red-600 hover:bg-red-700 text-white py-2 px-5 rounded-lg text-xs font-bold uppercase transition-colors"
              >
                Inplannen Personal Training
              </button>
            </div>
          )}
        </div>

        {/* Bottom indicator notes */}
        <div className="mt-8 flex items-center justify-center gap-2 max-w-md mx-auto text-center bg-neutral-900/60 p-3 rounded-2xl border border-neutral-900">
          <Info size={14} className="text-neutral-500 shrink-0" />
          <span className="text-[10px] text-neutral-400">
            Heb je blessures of train je liever 1-op-1? Neem gerust vooraf contact op via onze WhatsApp-ondersteuning.
          </span>
        </div>

      </div>
    </section>
  );
}
