/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Check, Flame, HelpCircle, Trophy, Sparkles, AlertCircle } from 'lucide-react';
import { PRICING_PLANS } from '../data';

interface TarievenProps {
  onOpenBooking: (classId: string | null) => void;
}

export default function Tarieven({ onOpenBooking }: TarievenProps) {
  // 'monthly' or 'annual' (with 15% discount)
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const getDiscountedPrice = (basePrice: number) => {
    if (billingCycle === 'annual') {
      return Math.round(basePrice * 0.85); // 15% off
    }
    return basePrice;
  };

  const includedBenefits = [
    'Geen inschrijfkosten (bespaar €25)',
    'Inclusief gebruik van bokszakken & materialen',
    'Begeleiding van gediplomeerde Alkmaarse trainers',
    'Gezellige bar-corner voor koffie & napraten',
    'Toegang tot de club-WhatsAppgroep voor specials'
  ];

  return (
    <section id="tarieven" className="py-20 bg-neutral-900 border-t border-b border-neutral-850 font-sans relative">
      <div className="absolute top-10 left-10 w-40 h-40 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-mono text-red-500 font-extrabold tracking-widest uppercase border border-red-900/40 bg-red-950/20 px-3 py-1 rounded-full">
            EERLIJK & TRANSPARANT
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
            TARIEVEN & ABONNEMENTEN
          </h2>
          <p className="text-sm text-neutral-400 mt-2">
            Geen verborgen addertjes of onverwachte kosten. Start vandaag met een gratis proefles en kies pas daarna het abonnement dat bij jou past.
          </p>
        </div>

        {/* Interactive Billing Cycle Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-xs font-bold uppercase transition-colors ${billingCycle === 'monthly' ? 'text-white' : 'text-neutral-500'}`}>
            Maandelijks opzegbaar
          </span>
          
          <button
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className="w-12 h-6 bg-red-900/30 rounded-full p-1 border border-red-650 flex items-center transition-all relative cursor-pointer"
            aria-label="Wissel facturatiecyclus"
          >
            <div
              className={`w-4 h-4 bg-red-500 rounded-full transition-all ${
                billingCycle === 'annual' ? 'translate-x-6 bg-yellow-500' : 'translate-x-0'
              }`}
            />
          </button>

          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-bold uppercase transition-colors ${billingCycle === 'annual' ? 'text-white' : 'text-neutral-500'}`}>
              Jaarpact (15% Korting)
            </span>
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono uppercase">
              Pak voordeel!
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch mb-16">
          {PRICING_PLANS.map((plan) => {
            const finalPrice = finalPriceCalculated(plan.price, plan.frequency);
            const isRitten = plan.type === 'rittenkaart';

            return (
              <div
                key={plan.id}
                className={`relative bg-neutral-950 border rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'border-red-600 shadow-2xl scale-[1.03] lg:-translate-y-2'
                    : 'border-neutral-850'
                }`}
              >
                {/* Popularity Banner */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-red-600 text-[10px] font-black uppercase text-white px-4 py-1 rounded-full flex items-center gap-1 shadow-lg tracking-widest leading-none border border-red-500">
                    <Flame size={12} className="fill-current text-yellow-400" />
                    MEEST RECENT GEKOZEN
                  </div>
                )}

                <div>
                  {/* Plan name */}
                  <div className="mb-4">
                    <h3 className="text-lg font-black text-white uppercase tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="text-[11px] font-mono text-neutral-500 mt-0.5 uppercase tracking-wide">
                      {plan.lessonsUrl}
                    </p>
                  </div>

                  {/* Pricing and cycle */}
                  <div className="mb-6 flex items-baseline gap-1.5">
                    <span className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                      &euro;{finalPrice}
                    </span>
                    <span className="text-xs text-neutral-400 lowercase font-mono">
                      / {isRitten ? '10 lessen' : billingCycle === 'annual' ? 'maand' : 'maand'}
                    </span>
                  </div>

                  {/* Bullet Benefits items list */}
                  <ul className="space-y-3 border-t border-neutral-900 pt-4 text-xs text-neutral-300 font-medium">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check size={14} className="text-red-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Action */}
                <div className="pt-8">
                  <button
                    onClick={() => onOpenBooking(null)}
                    className={`w-full text-center text-xs font-black uppercase tracking-wider py-3 px-4 rounded-xl transition-all ${
                      plan.popular
                        ? 'bg-red-650 hover:bg-red-700 text-white shadow-xl shadow-red-950/20'
                        : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-850 border border-neutral-800'
                    }`}
                  >
                    Selecteer & Probeer Gratis
                  </button>
                  <p className="text-[9px] text-neutral-600 text-center mt-2 font-mono uppercase">
                    Eerst proberen, daarna pas beslissen!
                  </p>
                </div>
              </div>
            );

            // local helper
            function finalPriceCalculated(basePrice: number, frequency: string) {
              if (frequency === '10 Ritten') return basePrice; // No auto discount for single pack rittenkaart
              return getDiscountedPrice(basePrice);
            }
          })}
        </div>

        {/* Visual Benefits Check-sheet block */}
        <div className="bg-neutral-955 border border-neutral-850 p-6 md:p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          <div className="lg:col-span-4 space-y-2">
            <span className="inline-flex items-center gap-1.5 bg-red-950 text-red-500 py-1 px-2.5 rounded text-[10px] uppercase font-bold tracking-widest border border-red-800/40">
              <Trophy size={11} /> All-in voordeel
            </span>
            <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">
              BIJ ELK LIDMAATSCHAP INBEGREPEN:
            </h3>
            <p className="text-xs text-neutral-400">
              Bij M-Sports betaal je voor resultaat, gezelligheid en topkwaliteit boksbegeleiding. Niks minder.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {includedBenefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2.5 bg-neutral-950 border border-neutral-900 p-3 rounded-xl">
                <div className="w-5 h-5 rounded-full bg-red-950 border border-red-800 flex items-center justify-center shrink-0">
                  <Check size={11} className="text-red-500" />
                </div>
                <span className="text-xs font-semibold text-neutral-200">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
