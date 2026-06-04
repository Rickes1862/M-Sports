/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALKMAAR_SEO_NAP } from '../data';

export default function WhatsappButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show a small bounce notification after 5 seconds to draw attention and boost conversion
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // Generate official WhatsApp API link
    const cleanPhone = ALKMAAR_SEO_NAP.whatsapp.replace(/\s+/g, '');
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;
    
    // Open in interactive manner
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-neutral-900 border border-neutral-800 text-white rounded-2xl shadow-2xl w-80 overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-red-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-lg border border-white/20">
                  M
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">M-Sports Support</h4>
                  <div className="flex items-center gap-1.5 text-xs text-red-100 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Binnen 15 min antwoord
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
                aria-label="Sluit chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-neutral-950/80 max-h-60 overflow-y-auto space-y-3 text-xs leading-relaxed">
              <div className="bg-neutral-800 p-3 rounded-2xl rounded-tl-none text-neutral-200">
                Osu! Jammer dat je er nog niet bent! 👋 Welkom bij M-Sports Kickboxing Alkmaar. Heb je een vraag over onze tarieven, het rooster of wil je meteen een gratis proefles boeken?
              </div>
              <div className="bg-neutral-800 p-3 rounded-2xl rounded-tl-none text-neutral-200">
                Stuur ons hieronder een berichtje en we nemen direct contact met je op via WhatsApp! 🥊
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="p-3 bg-neutral-900 border-t border-neutral-800 flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Typ je vraag..."
                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 transition-colors"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-neutral-950 p-2 rounded-xl transition-colors shrink-0 flex items-center justify-center"
                aria-label="Verstuur bericht"
              >
                <Send size={14} className="text-white" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <div className="relative">
        {showNotification && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="absolute bottom-16 right-0 bg-neutral-900 border border-neutral-800 text-white text-xs px-3 py-2 rounded-xl shadow-lg w-48 font-medium mr-1 text-center"
          >
            <div className="flex items-center gap-1.5 justify-center mb-1 font-bold text-red-500">
              <Flame size={12} className="animate-pulse" />
              GRATIS PROEFLES
            </div>
            Direct antwoord op WhatsApp!
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowNotification(false);
              }}
              className="absolute -top-1 -right-1 bg-neutral-800 text-neutral-400 p-0.5 rounded-full hover:text-white"
            >
              <X size={10} />
            </button>
          </motion.div>
        )}

        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setShowNotification(false);
          }}
          className={`flex items-center justify-center p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isOpen 
              ? 'bg-red-600 text-white' 
              : 'bg-emerald-500 hover:bg-emerald-600 text-white'
          }`}
          aria-label="Contact via WhatsApp"
        >
          {isOpen ? <X size={24} /> : <MessageCircle size={24} className="animate-pulse" />}
          
          {/* Pulsating badge */}
          {!isOpen && (
            <span className="absolute top-0 right-0 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
