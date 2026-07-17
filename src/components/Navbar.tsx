import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, MessageSquare, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TranslationSchema } from '../translations';

interface NavbarProps {
  onContactClick: () => void;
  onWorkClick: () => void;
  onServicesClick: () => void;
  activeLanguage: Language;
  onChangeLanguage: (lang: Language) => void;
  t: TranslationSchema;
}

export default function Navbar({ 
  onContactClick, 
  onWorkClick, 
  onServicesClick,
  activeLanguage,
  onChangeLanguage,
  t
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b-4 border-ink sticky top-0 bg-paper/95 backdrop-blur-md z-50 transition-colors">
      <div className="max-w-5xl mx-auto h-20 px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-stamp rounded-2xl flex items-center justify-center border-2 border-ink shadow-[3px_3px_0px_#1D1D1D] transition-transform duration-500 group-hover:rotate-12">
            <span className="text-2xl">🐫</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tight uppercase text-ink group-hover:text-stamp transition-colors">
              Camel Studio
            </span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-ink/60 -mt-1 font-bold">
              Digital Craftsmanship
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-black uppercase tracking-widest">
          <button 
            onClick={onServicesClick} 
            className="text-ink/80 hover:text-stamp transition-colors cursor-pointer"
          >
            {t.nav.services}
          </button>
          <button 
            onClick={onWorkClick} 
            className="text-ink/80 hover:text-stamp transition-colors cursor-pointer"
          >
            {t.nav.portfolio}
          </button>
          <a 
            href="#simulator" 
            className="text-ink/80 hover:text-stamp transition-colors"
          >
            {t.nav.liveDemo}
          </a>

          {/* Core Language Switcher Desktop */}
          <div className="flex items-center gap-1 bg-white border-2 border-ink p-0.5 rounded-lg shadow-[2px_2px_0px_#1D1D1D] ml-2">
            {(['en', 'am', 'tr'] as const).map((l) => (
              <button
                key={l}
                onClick={() => onChangeLanguage(l)}
                className={`px-2.5 py-1 text-[9.5px] font-display font-black rounded uppercase tracking-wider transition-all cursor-pointer ${
                  activeLanguage === l
                    ? 'bg-stamp text-white'
                    : 'bg-transparent text-ink/70 hover:bg-yellow/30'
                }`}
              >
                {l === 'en' ? 'EN' : l === 'am' ? 'አማ' : 'TR'}
              </button>
            ))}
          </div>

          <button
            onClick={onContactClick}
            className="bg-ink text-paper px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer active:translate-y-0.5 hover:bg-stamp hover:shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink transition-all flex items-center gap-1.5 ml-2"
          >
            <span>{t.nav.letsLaunch}</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </nav>

        {/* Mobile top tools: Toggle + Menu */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Quick toggle directly visible on mobile header so they don't have to look for it */}
          <div className="flex items-center gap-1 bg-white border-2 border-ink p-0.5 rounded-lg shadow-[2px_2px_0px_#1D1D1D]">
            {(['en', 'am', 'tr'] as const).map((l) => (
              <button
                key={l}
                onClick={() => onChangeLanguage(l)}
                className={`px-2 py-0.5 text-[8.5px] font-display font-black rounded uppercase transition-all cursor-pointer ${
                  activeLanguage === l
                    ? 'bg-stamp text-white'
                    : 'bg-transparent text-ink/70'
                }`}
              >
                {l === 'en' ? 'EN' : l === 'am' ? 'አማ' : 'TR'}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-ink hover:text-stamp transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6 stroke-[3]" /> : <Menu className="w-6 h-6 stroke-[3]" />}
          </button>
        </div>
      </div>

      {/* Mobile drop down */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t-2 border-ink bg-[#FFFBF0] absolute w-full left-0 z-40 overflow-hidden shadow-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-5 text-xs font-black uppercase tracking-widest">
              <button
                onClick={() => {
                  onServicesClick();
                  setIsOpen(false);
                }}
                className="text-left py-2 text-ink hover:text-stamp transition-colors cursor-pointer"
              >
                {t.nav.services}
              </button>
              <button
                onClick={() => {
                  onWorkClick();
                  setIsOpen(false);
                }}
                className="text-left py-2 text-ink hover:text-stamp transition-colors cursor-pointer"
              >
                {t.nav.portfolio}
              </button>
              <a
                href="#simulator"
                onClick={() => setIsOpen(false)}
                className="py-2 text-ink hover:text-stamp transition-colors"
              >
                {t.nav.liveDemo}
              </a>
              <hr className="border-ink/20 my-1" />
              <button
                onClick={() => {
                  onContactClick();
                  setIsOpen(false);
                }}
                className="w-full bg-ink text-paper py-3.5 rounded-xl font-display font-black text-center flex items-center justify-center gap-2 border-2 border-ink shadow-[4px_4px_0px_#FF6B35]"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.nav.talkToStudio}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
