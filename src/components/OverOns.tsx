/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Sparkles, Award, Heart, Check, Users, MapPin, Compass } from 'lucide-react';
import { TRAINERS } from '../data';

export default function OverOns() {
  const [activeTrainer, setActiveTrainer] = useState<string>('marc');

  const gymValues = [
    {
      title: 'Familiaire Sfeergroep',
      text: 'Er is geen haantjesgedrag of intimiderende houding. Iedereen, van leraar tot lid, begroet elkaar respectvol met Osu en stimuleert elkaar om fit te worden.',
      icon: <Users className="text-red-500" size={20} />
    },
    {
      title: 'Techniek Eerst',
      text: 'Kickboksen is een edele kunst. Wij slaan elkaar niet bont en blauw, maar leren gecontroleerd stoten, trappen, ontwijken en combinaties maken op pads en bokszaken.',
      icon: <Award className="text-red-500" size={20} />
    },
    {
      title: 'Veiligheid Boven Sparring',
      text: 'Fysiek intensief sparren is 100% optioneel en alleen toegestaan onder strak toezicht van trainer Marc. Onze populaire zaktrainingen zijn zelfs volledig spar-vrij!',
      icon: <Shield className="text-red-500" size={20} />
    }
  ];

  return (
    <section id="over-ons" className="py-20 bg-neutral-900 border-t border-b border-neutral-850 font-sans relative">
      <div className="absolute top-1/2 left-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-mono text-red-500 font-extrabold tracking-widest uppercase border border-red-900/40 bg-red-950/20 px-3 py-1 rounded-full">
            DREMPELLOOS EN PROFESSIONEEL
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mt-3">
            HET TEAM ACHTER M-SPORTS ALKMAAR
          </h2>
          <p className="text-sm text-neutral-405 mt-2">
            Bij M-Sports train je onder leiding van gecertificeerde kickboksers en trainers die passie hebben voor het vak. Ontdek wie jou begeleidt naar je doelstellingen.
          </p>
        </div>

        {/* Vision & Values section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {gymValues.map((val) => (
            <div
              key={val.title}
              className="bg-neutral-950 border border-neutral-850 p-6 rounded-2xl space-y-3 relative group hover:border-red-650 transition-colors"
            >
              <div className="w-10 h-10 bg-neutral-900 border border-neutral-850 rounded-xl flex items-center justify-center">
                {val.icon}
              </div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight group-hover:text-red-500 transition-colors">
                {val.title}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {val.text}
              </p>
            </div>
          ))}
        </div>

        {/* Meet the Trainers Dynamic Interaction Panel */}
        <div className="bg-neutral-955 border border-neutral-850 rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Trainer Switcher Tabs Left */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-mono text-red-500 font-extrabold uppercase tracking-widest mb-4">
              ONTMOET DE TRAINERS:
            </h4>
            
            <div className="flex flex-col gap-2">
              {TRAINERS.map((trainer) => (
                <button
                  key={trainer.id}
                  onClick={() => setActiveTrainer(trainer.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 relative overflow-hidden ${
                    activeTrainer === trainer.id
                      ? 'bg-neutral-900 border-red-650 text-white'
                      : 'bg-neutral-950/60 border-neutral-900 text-neutral-400 hover:bg-neutral-900'
                  }`}
                >
                  {activeTrainer === trainer.id && (
                    <div className="absolute left-0 top-0 w-1 h-full bg-red-600" />
                  )}
                  
                  {/* Avatar graphic placeholder */}
                  <div className="w-8 h-8 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center font-bold text-sm text-red-500 shrink-0">
                    {trainer.avatar}
                  </div>
                  <div>
                    <span className="text-xs font-black uppercase block tracking-tight">
                      {trainer.name}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold mt-0.5">
                      {trainer.role.split(' ')[0]} Specialist
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Trainer Details Right */}
          <div className="lg:col-span-8 bg-neutral-950 border border-neutral-900 p-6 rounded-2xl min-h-[290px] flex flex-col justify-between">
            {(() => {
              const trainer = TRAINERS.find((t) => t.id === activeTrainer) || TRAINERS[0];
              return (
                <div className="space-y-4">
                  {/* Header metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-900 pb-4">
                    <div>
                      <h3 className="text-xl font-black text-white uppercase tracking-tight">
                        {trainer.name}
                      </h3>
                      <p className="text-xs font-mono text-red-400 font-medium mt-0.5">
                        {trainer.role}
                      </p>
                    </div>
                    <span className="bg-red-950/40 border border-red-800 text-red-400 text-[10px] font-bold py-1 px-3 rounded uppercase font-mono tracking-wider">
                      ★ Gediplomeerd
                    </span>
                  </div>

                  {/* Bio biography text */}
                  <p className="text-xs md:text-sm text-neutral-300 leading-relaxed italic">
                    &ldquo;{trainer.bio}&rdquo;
                  </p>

                  {/* Specialties tag metrics */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[9px] text-neutral-500 block uppercase font-mono tracking-widest font-bold">🎯 SPECIFIEKE EXCELLENTIES:</span>
                    <div className="flex flex-wrap gap-2">
                      {trainer.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="bg-neutral-900 border border-neutral-850 px-2.5 py-1 rounded text-[10.5px] font-medium text-neutral-250 flex items-center gap-1.5"
                        >
                          <Check size={12} className="text-red-500" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

        </div>

      </div>
    </section>
  );
}
