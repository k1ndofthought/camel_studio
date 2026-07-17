import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { TranslationSchema } from '../translations';

interface HeroProps {
  onContactClick: () => void;
  onWorkClick: () => void;
  t: TranslationSchema;
}

export default function Hero({ onContactClick, onWorkClick, t }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', damping: 20, stiffness: 100 } 
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 md:pt-20 pb-20 px-6 max-w-5xl mx-auto">
      {/* Decorative background stamps */}
      <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-yellow/20 border-2 border-ink/40 flex items-center justify-center font-display text-[10px] font-black text-ink/30 rotate-12 -z-10 select-none">
        EST. 2024
      </div>
      <div className="absolute bottom-16 left-6 w-32 h-32 rounded-full border-2 border-dashed border-ink/20 -z-10 select-none hidden md:block"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center flex flex-col items-center"
      >
        {/* Upper Badge */}
        <motion.div 
          variants={itemVariants}
          className="inline-flex items-center gap-2 bg-teal text-white px-4 py-1.5 rounded-full mb-8 text-[10px] font-black uppercase tracking-[0.2em] shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.hero.badge}</span>
        </motion.div>

        {/* Title */}
        <motion.h1 
          variants={itemVariants}
          className="font-display font-black text-4xl sm:text-6xl md:text-[80px] leading-[0.95] tracking-tighter mb-6 uppercase text-ink max-w-4xl mx-auto"
        >
          {t.hero.title}<br/>
          <span className="text-stamp">{t.hero.titleAccent}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          variants={itemVariants}
          className="mt-6 text-base md:text-xl text-ink/70 max-w-2xl mx-auto leading-relaxed font-semibold"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Action Triggers */}
        <motion.div 
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto"
        >
          <button
            onClick={onContactClick}
            className="w-full sm:w-auto bg-stamp text-white font-display font-black uppercase tracking-widest px-8 py-5 rounded-2xl shadow-[6px_6px_0px_#1D1D1D] border-2 border-ink hover:-translate-y-1 transition-all active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.hero.talkToUs}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 stroke-[3]" />
          </button>
          
          <button
            onClick={onWorkClick}
            className="w-full sm:w-auto border-2 border-ink text-ink bg-white font-display font-black uppercase tracking-widest px-8 py-5 rounded-2xl shadow-[6px_6px_0px_#FFD166] hover:-translate-y-1 transition-all active:translate-y-0 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>{t.hero.exploreWork}</span>
          </button>
        </motion.div>

        {/* Feature Highlights Grid */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 pt-12 border-t-2 border-ink/10 w-full grid grid-cols-2 md:grid-cols-4 gap-6 text-left"
        >
          <div className="flex gap-2.5 items-start">
            <div className="mt-1 bg-stamp/20 p-1.5 rounded-lg text-ink border border-ink">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm text-ink uppercase tracking-tight">{t.hero.zeroFees}</h4>
              <p className="text-xs text-ink/60 mt-0.5 font-bold">{t.hero.zeroFeesDesc}</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="mt-1 bg-teal/20 p-1.5 rounded-lg text-ink border border-ink">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm text-ink uppercase tracking-tight">{t.hero.superFast}</h4>
              <p className="text-xs text-ink/60 mt-0.5 font-bold">{t.hero.superFastDesc}</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="mt-1 bg-yellow/20 p-1.5 rounded-lg text-ink border border-ink">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm text-ink uppercase tracking-tight">{t.hero.zeroCode}</h4>
              <p className="text-xs text-ink/60 mt-0.5 font-bold">{t.hero.zeroCodeDesc}</p>
            </div>
          </div>

          <div className="flex gap-2.5 items-start">
            <div className="mt-1 bg-peach/20 p-1.5 rounded-lg text-ink border border-ink">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <div>
              <h4 className="font-display font-black text-sm text-ink uppercase tracking-tight">{t.hero.socialFlow}</h4>
              <p className="text-xs text-ink/60 mt-0.5 font-bold">{t.hero.socialFlowDesc}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
