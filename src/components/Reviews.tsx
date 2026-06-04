/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Star, MessageSquareCode, Quote, Flame, Heart, TrendingUp, Sparkles } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Reviews() {
  const [activeTab, setActiveTab] = useState<'all' | 'results'>('all');

  const beforeAfters = [
    {
      name: 'Michael out Alkmaar',
      goal: 'Conditie & Gewichtsverlies',
      metric: '-14 Kilogram in 6 maanden!',
      quote: 'Vroeger vond ik fitness dodelijk saai. De zaktrainingen hier zijn zo intensief en gevarieerd dat de kilo\'s eraf vlogen zonder dat ik het doorhad. Een echte aanrader voor iedereen in Alkmaar!'
    },
    {
      name: 'Jessica S.',
      goal: 'Zelfvertrouwen & Kracht',
      metric: 'Van burn-out naar topfit',
      quote: 'Door de bokslessen bij M-Sports voel ik me mentaal en fysiek ijzersterk. Het is de perfecte uitlaatklep na drukke kantoordagen en de meiden in de damesgroep steunen elkaar enorm.'
    }
  ];

  return (
    <section className="py-20 bg-neutral-950 font-sans relative">
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-red-500 font-extrabold tracking-widest uppercase border border-red-900/40 bg-red-950/20 px-3 py-1 rounded-full">
            ECHTE REVIEWS EN RESULTATEN
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
            WAT LEDEN ZEGGEN OVER M-SPORTS
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Bij M-Sports Alkmaar bouwen we samen aan een fitte community. Geen gladde verkooppraatjes, maar de eerlijke ervaringen van onze actieve sporters.
          </p>

          {/* Review Segment Toggle Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8 bg-neutral-905 p-1.5 rounded-xl w-fit mx-auto border border-neutral-900">
            <button
              onClick={() => setActiveTab('all')}
              className={`text-xs font-bold uppercase py-2 px-5 rounded-lg transition-all ${
                activeTab === 'all'
                  ? 'bg-neutral-800 text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Google Reviews (4.9⭐)
            </button>
            <button
              onClick={() => setActiveTab('results')}
              className={`text-xs font-bold uppercase py-2 px-5 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'results'
                  ? 'bg-neutral-800 text-white shadow'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <TrendingUp size={14} className="text-red-500" /> Succesverhalen
            </button>
          </div>
        </div>

        {activeTab === 'all' ? (
          /* Google Reviews Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-neutral-900 border border-neutral-850 p-6 rounded-2xl flex flex-col justify-between relative"
              >
                {/* Decorative Quote Icon */}
                <span className="absolute top-4 right-6 text-neutral-800 pointer-events-none select-none">
                  <Quote size={40} className="stroke-[1px]" />
                </span>

                <div>
                  <div className="flex items-center gap-1.5 text-yellow-550 mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={15} className="fill-current text-yellow-400" />
                    ))}
                    <span className="text-[10px] text-neutral-500 font-mono font-bold uppercase ml-2">VERIFIEERD</span>
                  </div>

                  <p className="text-xs md:text-sm text-neutral-300 leading-relaxed italic">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-900 pt-4 text-xs font-mono">
                  <div>
                    <span className="font-extrabold text-neutral-200 block">{rev.name}</span>
                    <span className="text-[10px] text-neutral-500 block uppercase mt-0.5">{rev.role}</span>
                  </div>
                  <span className="text-[10px] text-neutral-600 font-bold">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Before Afters Metric Stories */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {beforeAfters.map((story) => (
              <div
                key={story.name}
                className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-850 rounded-2xl p-6 md:p-8 relative overflow-hidden"
              >
                {/* Red accents badge */}
                <div className="absolute top-0 right-0 bg-red-950 text-red-500 text-[10px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-bl-xl border-l border-b border-red-800/40 font-mono">
                  RESULTAAT BEHAALD
                </div>

                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-red-950 flex items-center justify-center text-red-500">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <h4 className="font-black text-white text-base leading-none uppercase">{story.name}</h4>
                      <span className="text-[9.5px] text-neutral-500 block uppercase font-mono mt-1">Doel: {story.goal}</span>
                    </div>
                  </div>

                  <div className="bg-neutral-950 border border-neutral-900 p-3.5 rounded-xl">
                    <span className="text-[10px] text-neutral-500 font-mono uppercase block">Sleutel-statistiek:</span>
                    <p className="text-base font-black text-emerald-400 uppercase tracking-tight mt-0.5">
                      {story.metric}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-300 italic leading-relaxed">
                    &ldquo;{story.quote}&ldquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Global Google review count bar */}
        <div className="mt-12 text-center text-xs font-mono text-neutral-500">
          Of lees al onze <strong>112+ unaniem positieve Google Reviews</strong> over M-Sports Kickboxing Alkmaar online!
        </div>

      </div>
    </section>
  );
}
