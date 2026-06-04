/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Check, Calendar, User, Phone, Mail, Flame, Shield, MapPin, Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLASSES, ALKMAAR_SEO_NAP } from '../data';
import { ClassItem, Booking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClassId: string | null;
  onBookingSuccess?: (booking: Booking) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedClassId,
  onBookingSuccess
}: BookingModalProps) {
  // Form step controls is 1: details, 2: Success
  const [step, setStep] = useState<1 | 2>(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [experience, setExperience] = useState<'Geen ervaring' | 'Wat ervaring' | 'Gevorderd'>('Geen ervaring');
  const [chosenClassId, setChosenClassId] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Sync state if selectedClassId changes
  useEffect(() => {
    if (selectedClassId) {
      setChosenClassId(selectedClassId);
    } else {
      setChosenClassId(CLASSES[1]?.id || ''); // Default to Maandag Zaktraining
    }
  }, [selectedClassId, isOpen]);

  if (!isOpen) return null;

  const selectedClass = CLASSES.find(c => c.id === chosenClassId) || null;

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!firstName.trim()) tempErrors.firstName = 'Voornaam is verplicht';
    if (!lastName.trim()) tempErrors.lastName = 'Achternaam is verplicht';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Vul een geldig e-mailadres in';
    if (!phone.trim() || phone.length < 8) tempErrors.phone = 'Vul een geldig telefoonnummer in';
    if (!age.trim() || isNaN(Number(age)) || Number(age) < 6) tempErrors.age = 'Geldige leeftijd is vereist (minimaal 6 jaar)';
    if (!chosenClassId) tempErrors.chosenClassId = 'Kies een proefles-uur';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    // Simulate sending to gym backend
    setTimeout(() => {
      const liveBooking: Booking = {
        id: 'B-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        firstName,
        lastName,
        email,
        phone,
        age,
        experience,
        classItem: selectedClass,
        preferredDay: selectedClass ? selectedClass.day : 'Maandag',
        notes,
        bookingDate: new Date().toLocaleDateString('nl-NL')
      };

      // Save to local storage for persistence across reloads
      const existing = localStorage.getItem('m_sports_bookings');
      const list = existing ? JSON.parse(existing) : [];
      list.push(liveBooking);
      localStorage.setItem('m_sports_bookings', JSON.stringify(list));

      setConfirmedBooking(liveBooking);
      setIsLoading(false);
      setStep(2);
      if (onBookingSuccess) {
        onBookingSuccess(liveBooking);
      }
    }, 1200);
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setAge('');
    setExperience('Geen ervaring');
    setNotes('');
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-xl shadow-2xl p-6 overflow-hidden my-8"
      >
        {/* Glow Element */}
        <div className="absolute top-0 left-1/4 w-48 h-1 bg-gradient-to-r from-red-600 via-yellow-500 to-transparent blur" />

        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white bg-neutral-850 p-2 rounded-xl transition-colors duration-150"
          aria-label="Sluiten"
        >
          <X size={18} />
        </button>

        {step === 1 ? (
          <div>
            {/* Title */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-1 bg-red-950 border border-red-800 text-red-400 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full font-semibold">
                <Flame size={12} className="animate-pulse" /> Directe Toegang
              </span>
              <h3 id="booking-modal-title" className="text-xl md:text-2xl font-black text-white mt-2 tracking-tight uppercase">
                Gratis Proefles Aanvragen
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Vul je gegevens in. Onze trainer Marc of Sarah neemt direct contact met je op om je datum te bevestigen.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* First name */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Voornaam <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
                    <input
                      type="text"
                      placeholder="bijv. Michael"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className={`w-full bg-neutral-950 border ${errors.firstName ? 'border-red-500' : 'border-neutral-800'} rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-all`}
                    />
                  </div>
                  {errors.firstName && <p className="text-[10px] text-red-500 mt-0.5">{errors.firstName}</p>}
                </div>

                {/* Last name */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Achternaam <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="bijv. de Vos"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={`w-full bg-neutral-950 border ${errors.lastName ? 'border-red-500' : 'border-neutral-800'} rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-all`}
                  />
                  {errors.lastName && <p className="text-[10px] text-red-500 mt-0.5">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    E-mail <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
                    <input
                      type="email"
                      placeholder="bijv. michael@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full bg-neutral-950 border ${errors.email ? 'border-red-500' : 'border-neutral-800'} rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-all`}
                    />
                  </div>
                  {errors.email && <p className="text-[10px] text-red-500 mt-0.5">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Telefoonnummer <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
                    <input
                      type="tel"
                      placeholder="bijv. 06 12345678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`w-full bg-neutral-950 border ${errors.phone ? 'border-red-500' : 'border-neutral-800'} rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-all`}
                    />
                  </div>
                  {errors.phone && <p className="text-[10px] text-red-500 mt-0.5">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Age */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Leeftijd <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    placeholder="bijv. 24"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className={`w-full bg-neutral-950 border ${errors.age ? 'border-red-500' : 'border-neutral-800'} rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-all`}
                  />
                  {errors.age && <p className="text-[10px] text-red-500 mt-0.5">{errors.age}</p>}
                </div>

                {/* Experience Select */}
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                    Ervaring Kickboksen
                  </label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-[7px] text-xs text-white focus:outline-none focus:border-red-600 transition-all"
                  >
                    <option value="Geen ervaring">Geen ervaring (Beginner af aan)</option>
                    <option value="Wat ervaring">Wat ervaring (Weet basistechnieken)</option>
                    <option value="Gevorderd">Gevorderd / Sparringspartner</option>
                  </select>
                </div>
              </div>

              {/* Class selector */}
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                  Kies jouw proefles lesuur <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
                  <select
                    value={chosenClassId}
                    onChange={(e) => setChosenClassId(e.target.value)}
                    className={`w-full bg-neutral-950 border ${errors.chosenClassId ? 'border-red-500' : 'border-neutral-800'} rounded-xl pl-9 pr-3 py-[9px] text-xs text-white focus:outline-none focus:border-red-600 transition-all`}
                  >
                    {CLASSES.map((item) => (
                      <option key={item.id} value={item.id}>
                        [{item.day}] {item.name} | {item.time} ({item.level}) - {item.trainer.split(' ')[0]}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.chosenClassId && <p className="text-[10px] text-red-500 mt-0.5">{errors.chosenClassId}</p>}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1">
                  Bijzonderheden of Doelen (Optioneel)
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-2.5 h-4 w-4 text-neutral-500" />
                  <textarea
                    placeholder="bijv. herstellende van schouderblessure, wil conditie verbeteren..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-all resize-none"
                  />
                </div>
              </div>

              {/* Guarantee Bar */}
              <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-850 p-2.5 rounded-xl">
                <Shield size={14} className="text-red-500 shrink-0" />
                <p className="text-[9.5px] text-neutral-400 leading-normal">
                  <strong>Geen addertjes of verplichtingen</strong>. Het is 100% gratis en we voorzien je kosteloos van bokshandschoenen en scheenbeschermers tijdens deze eerste les!
                </p>
              </div>

              {/* Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-1/3 border border-neutral-800 hover:bg-neutral-850 text-neutral-300 font-bold py-2.5 rounded-xl text-xs transition-colors"
                >
                  Annuleren
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-2/3 bg-red-600 hover:bg-red-700 text-white font-black uppercase tracking-wider py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 relative shadow-lg shadow-red-950/20"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Verwerken...
                    </>
                  ) : (
                    <>
                      Proefles Vastleggen
                      <Sparkles size={14} className="text-yellow-400" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* CONFIRMATION STRIPED TICKET */
          <div className="text-center py-4 font-sans">
            <div className="mx-auto w-12 h-12 bg-emerald-950 border border-emerald-500 text-emerald-400 rounded-full flex items-center justify-center mb-4">
              <Check size={24} />
            </div>
            
            <h3 className="text-xl font-black text-white uppercase tracking-tight">Osu! Je proefles is gereserveerd!</h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto">
              Je aanvraag is succesvol verwerkt. We hebben je een bevestiging gestuurd en trainer Marc stuurt je spoedig een WhatsApp bericht.
            </p>

            {/* Ticket Graphic representation */}
            <div className="my-6 bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden shadow-inner text-left relative">
              {/* Ticket cutouts on the sides */}
              <div className="absolute top-1/2 -left-2.5 w-5 h-5 rounded-full bg-neutral-900 border-r border-neutral-800 transform -translate-y-1/2" />
              <div className="absolute top-1/2 -right-2.5 w-5 h-5 rounded-full bg-neutral-900 border-l border-neutral-800 transform -translate-y-1/2" />

              {/* Ticket header */}
              <div className="bg-red-950/40 p-4 border-b border-neutral-850 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-widest">
                    M-SPORTS TICKET
                  </span>
                  <p className="text-xs font-bold text-white mt-0.5">
                    {confirmedBooking?.classItem?.name}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-neutral-400 block">ID NUMMER</span>
                  <span className="text-xs font-mono font-bold text-white">{confirmedBooking?.id}</span>
                </div>
              </div>

              {/* Ticket detail list */}
              <div className="p-4 grid grid-cols-2 gap-3 text-xs border-b border-dashed border-neutral-850">
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase font-mono">Deelnemer</span>
                  <span className="font-semibold text-neutral-200">{confirmedBooking?.firstName} {confirmedBooking?.lastName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase font-mono">Leeftijd</span>
                  <span className="font-semibold text-neutral-200">{confirmedBooking?.age} jaar</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase font-mono">Lesdag & Tijd</span>
                  <span className="text-red-400 font-bold">{confirmedBooking?.preferredDay} om {confirmedBooking?.classItem?.time}</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-500 block uppercase font-mono">Trainer</span>
                  <span className="font-semibold text-neutral-300">{confirmedBooking?.classItem?.trainer}</span>
                </div>
              </div>

              {/* What to bring */}
              <div className="p-4 bg-neutral-900/50 text-[11px] space-y-1.5">
                <span className="text-[9px] text-neutral-500 block uppercase font-mono tracking-wider font-bold">🎯 Checklist voor je proefles:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-neutral-300 font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    Sportbroek & schoon T-shirt
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    Waterfles & schone handdoek
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    Handschoenen (leen je van ons!)
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    Trainer vangt je 15 min vooraf op
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <p className="flex items-center justify-center gap-1.5 text-xs text-neutral-400 font-medium mb-6">
              <MapPin size={14} className="text-red-500" />
              {ALKMAAR_SEO_NAP.address} (Alkmaar)
            </p>

            <button
              onClick={handleReset}
              className="bg-red-650 hover:bg-red-700 text-white font-bold uppercase tracking-wider py-2.5 px-6 rounded-xl text-xs transition-colors inline-flex items-center justify-center"
            >
              Geweldig, ik ben erbij!
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
