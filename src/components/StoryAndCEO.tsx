import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Linkedin, 
  Github, 
  MessageCircle, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Flame, 
  Droplets, 
  Coins, 
  TrendingUp, 
  CheckCircle, 
  RefreshCw 
} from 'lucide-react';
import { Language, TranslationSchema } from '../translations';

interface StoryAndCEOProps {
  t: TranslationSchema;
  lang: Language;
}

const localText = {
  en: {
    back: "Back",
    next: "Next Chapter 🐫",
    restart: "Begin Journey Anew 🔄",
    tempLabel: "Sahara Desert Temperature",
    waterLabel: "Camel Water Reserve",
    quenchBtn: "Replenish Water 💧",
    waterStatusHot: "Blistering heat! Keep the camel hydrated!",
    waterStatusSafe: "Camel is walking strong through the sand dunes.",
    calcHeader: "Interactive Middleman Tax Calculator",
    salesLabel: "Your Monthly Business Sales",
    middlemanCut: "30% Marketplace Cut (Lost)",
    camelStudioCut: "Camel Studio Cut (Saved!)",
    savingsLabel: "Monthly Commission Saved!",
    activateOasis: "Activate Growth Oasis 🌴",
    oasisSuccess: "Oasis Activated! Your digital stream is flowing.",
    blueprintUnlocked: "Zero-Commission checkout and social systems are now active for your business.",
    scrollProposal: "Plan Your Project Below",
    journeyLine: "The Caravan Journey across the Sahara"
  },
  am: {
    back: "ወደኋላ",
    next: "ቀጣይ ምዕራፍ 🐫",
    restart: "ጉዞውን እንደገና ጀምር 🔄",
    tempLabel: "የሳሃራ በረሃ የሙቀት መጠን",
    waterLabel: "የግመሉ የውሃ ክምችት",
    quenchBtn: "ውሃ አጠጣው 💧",
    waterStatusHot: "ከፍተኛ ሙቀት! ግመሉን ውሃ አጠጣው!",
    waterStatusSafe: "ግመሉ በታማኝነት በረሃውን እያቋረጠ ነው::",
    calcHeader: "የመካከለኛ አላፊዎች አስሊ (ኮሚሽን)",
    salesLabel: "የድርጅትዎ ወርሃዊ ሽያጭ",
    middlemanCut: "30% የሚወሰድባችሁ ኮሚሽን",
    camelStudioCut: "የካሜል ስቱዲዮ ክፍያ (የዳነ!)",
    savingsLabel: "በወር የሚተርፍዎት ንጹህ ትርፍ!",
    activateOasis: "የዕድገት ምንጭን ክፈት 🌴",
    oasisSuccess: "የዕድገት ምንጭ ተከፈተ! ዲጂታል ውሃው እየፈሰሰ ነው::",
    blueprintUnlocked: "ያለ ምንም ኮሚሽን የሚሰራ የማዘዣ እና የማህበራዊ ሚዲያ ስርዓት ለድርጅትዎ ተዘጋጅቷል::",
    scrollProposal: "የፕሮጀክት እቅድዎን ከታች ያውጡ",
    journeyLine: "የግመሉ ጉዞ በሰሃራ በረሃ ውስጥ"
  },
  tr: {
    back: "Geri",
    next: "Sonraki Aşama 🐫",
    restart: "Yolculuğa Yeniden Başla 🔄",
    tempLabel: "Sahra Çölü Sıcaklığı",
    waterLabel: "Devenin Su Deposu",
    quenchBtn: "Su Takviyesi Yap 💧",
    waterStatusHot: "Kavurucu sıcaklık! Deveyi susuz bırakmayın!",
    waterStatusSafe: "Deve kum tepeleri arasında güvenle ilerliyor.",
    calcHeader: "Komisyon Aracı Vergi Hesaplayıcı",
    salesLabel: "Aylık İşletme Cironuz",
    middlemanCut: "%30 Aracı Komisyonu (Kayıp)",
    camelStudioCut: "Camel Studio Kesintisi (Sıfır!)",
    savingsLabel: "Aylık Tasarruf Ettiğiniz Kâr!",
    activateOasis: "Büyüme Vahasını Aktif Et 🌴",
    oasisSuccess: "Vaha Aktifleştirildi! Dijital akışınız başladı.",
    blueprintUnlocked: "Komisyonsuz sipariş ve gelişmiş sosyal içerik altyapınız işletmeniz için hazır.",
    scrollProposal: "Aşağıda Projenizi Planlayın",
    journeyLine: "Sahra Çölü Kervan Hattı"
  }
};

export default function StoryAndCEO({ t, lang }: StoryAndCEOProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  
  // Localized interactive text strings
  const strings = localText[lang] || localText.en;

  // Step 1: Desert Heat states
  const [heatTemp, setHeatTemp] = useState<number>(38);
  const [camelWater, setCamelWater] = useState<number>(100);

  // Step 2: Middleman cut calculator states
  const [salesVolume, setSalesVolume] = useState<number>(3000);

  // Step 3: Celebration states
  const [oasisUnlocked, setOasisUnlocked] = useState<boolean>(false);
  const [showSplash, setShowSplash] = useState<boolean>(false);

  // Auto drain camel water if temperature is boiling hot
  useEffect(() => {
    if (activeStep === 0 && heatTemp > 42) {
      const interval = setInterval(() => {
        setCamelWater(prev => Math.max(0, prev - 1));
      }, 300);
      return () => clearInterval(interval);
    }
  }, [activeStep, heatTemp]);

  const handleQuench = () => {
    setCamelWater(100);
  };

  const handleOasisClick = () => {
    setOasisUnlocked(true);
    setShowSplash(true);
    setTimeout(() => {
      setShowSplash(false);
    }, 3000);
  };

  // 3-Stage Caravan Steps mapping the original translations directly to the stages
  const storyStages = [
    {
      id: 0,
      title: lang === 'am' ? '፩. የሰሃራ በረሃ ጉዞ' : lang === 'tr' ? '1. Sahra Çölü Yolculuğu' : '1. The Sahara Caravan',
      subtitle: lang === 'am' ? 'የድርጅትዎ የህይወት መስመር' : lang === 'tr' ? 'İşletmenizin Can Suyu' : 'Your Business Lifeline',
      paragraph: t.story.paragraphs[0],
      icon: '🏜️',
      visualType: 'heat_simulator'
    },
    {
      id: 1,
      title: lang === 'am' ? '፪. የንጹህ ውሃ መፍትሄዎች' : lang === 'tr' ? '2. Can Kurtaran Su' : '2. Quenching the Thirst',
      subtitle: lang === 'am' ? 'ዜሮ ኮሚሽንና እጅግ ፈጣን ድረ-ገጾች' : lang === 'tr' ? 'Aracısız Hızlı Çözümler' : 'Direct, Commission-Free Systems',
      paragraph: t.story.paragraphs[1],
      icon: '💧',
      visualType: 'calculator'
    },
    {
      id: 2,
      title: lang === 'am' ? '፫. የበለጸገው ገነት' : lang === 'tr' ? '3. Bereketli Vahaya Ulaşım' : '3. Reaching the Oasis',
      subtitle: lang === 'am' ? 'በሙሉ አቅም ማደግ' : lang === 'tr' ? 'Tam Güçle Büyüme' : 'Unleashed Organic Profit',
      paragraph: t.story.paragraphs[2],
      icon: '🌴',
      visualType: 'oasis_unblocker'
    }
  ];

  // Progress variables for calculations
  const middlemanCutValue = Math.round(salesVolume * 0.30);
  const camelStudioSavings = middlemanCutValue;

  const handleScrollToProposal = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="our-story" className="py-24 px-6 max-w-5xl mx-auto border-t-2 border-ink/10 relative overflow-hidden">
      {/* Decorative sun element in bg */}
      <div className="absolute top-1/4 right-1/3 w-32 h-32 rounded-full bg-yellow/5 -z-10 blur-xl pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* LEFT COLUMN: Deep Interactive Storyboard Engine */}
        <div className="lg:col-span-7 flex flex-col justify-between text-left bg-white border-4 border-ink p-6 md:p-8 rounded-[2.5rem] shadow-[8px_8px_0px_#1D1D1D] relative">
          
          {/* Top meta row */}
          <div>
            <div className="flex items-center justify-between border-b-2 border-ink/10 pb-4 mb-6">
              <div className="inline-flex items-center gap-2 bg-yellow text-ink px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-[2.5px_2.5px_0px_#1D1D1D] border-2 border-ink">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.story.badge}</span>
              </div>
              
              <span className="font-mono text-[10px] text-ink/40 font-black tracking-wider uppercase">
                {activeStep + 1} / 3 {lang === 'am' ? 'የጉዞ ማቆሚያ' : lang === 'tr' ? 'Durak' : 'Milestones'}
              </span>
            </div>

            {/* Interactive Progress Map Timeline */}
            <div className="bg-[#FFFBF0] border-2 border-ink rounded-2xl p-4.5 mb-6 shadow-[3px_3px_0px_#1D1D1D]">
              <span className="block font-mono text-[9px] uppercase tracking-wider text-ink/50 font-black mb-2 text-center">
                {strings.journeyLine}
              </span>
              
              <div className="relative flex items-center justify-between px-4">
                {/* Connecting dotted pipeline */}
                <div className="absolute left-6 right-6 top-1/2 h-0.5 border-t-2 border-dashed border-ink/30 -translate-y-1/2"></div>
                
                {/* Active progress slide-bar fill */}
                <div 
                  className="absolute left-6 h-0.5 bg-stamp transition-all duration-500 top-1/2 -translate-y-1/2"
                  style={{ width: `${activeStep === 0 ? '0%' : activeStep === 1 ? '50%' : '100%'}` }}
                ></div>

                {/* Camel Caravan Glide positioner */}
                <div 
                  className="absolute left-5 right-5 h-8 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-500 ease-out z-10"
                  style={{ 
                    transform: `translateX(calc(${activeStep === 0 ? '0%' : activeStep === 1 ? '50%' : '100%'} - ${activeStep === 0 ? '0px' : activeStep === 1 ? '16px' : '32px'}))` 
                  }}
                >
                  <span className="text-2xl block animate-bounce">🐫</span>
                </div>

                {/* Dotted stations */}
                {storyStages.map((stage) => {
                  const isPassed = activeStep >= stage.id;
                  const isActive = activeStep === stage.id;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => setActiveStep(stage.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all cursor-pointer relative z-20 ${
                        isActive 
                          ? 'bg-yellow text-ink border-ink scale-110 shadow-[3px_3px_0px_#1D1D1D]' 
                          : isPassed 
                          ? 'bg-[#00A896] text-white border-ink shadow-[2px_2px_0px_#1D1D1D]' 
                          : 'bg-white text-ink/40 border-ink/25 hover:border-ink hover:text-ink shadow-[2px_2px_0px_rgba(29,29,29,0.05)]'
                      }`}
                      aria-label={`Go to stage ${stage.id + 1}`}
                    >
                      <span className="text-sm font-bold">{stage.icon}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Dynamic Text Stage */}
            <div className="min-h-56">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-widest font-black text-stamp bg-stamp/10 px-2 py-0.5 rounded border border-stamp/20">
                      {storyStages[activeStep].subtitle}
                    </span>
                    <h3 className="font-display font-black text-2xl uppercase tracking-tight text-ink mt-2">
                      {storyStages[activeStep].title}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-ink/80 leading-relaxed font-semibold pl-4 border-l-4 border-stamp">
                    {storyStages[activeStep].paragraph}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* DYNAMIC INTERACTIVE VISUAL PANELS */}
          <div className="mt-6 border-t-2 border-ink/10 pt-6">
            <AnimatePresence mode="wait">
              {/* STAGE 1 VISUAL: Heat Simulator */}
              {activeStep === 0 && (
                <motion.div
                  key="heat_visual"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-5 rounded-2xl border-2 border-ink transition-colors relative overflow-hidden flex flex-col justify-between shadow-[3px_3px_0px_#1D1D1D]"
                  style={{ 
                    backgroundColor: `rgba(255, ${200 - (heatTemp - 30) * 4}, ${150 - (heatTemp - 30) * 5}, 0.25)` 
                  }}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <span className="font-mono text-[10px] text-ink/50 uppercase font-black block">
                        {strings.tempLabel}
                      </span>
                      <span className="font-display font-black text-xl text-ink flex items-center gap-1.5 uppercase mt-0.5">
                        <Flame className={`w-5 h-5 text-stamp ${heatTemp > 42 ? 'animate-pulse' : ''}`} />
                        <span>{heatTemp}°C</span>
                      </span>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="font-mono text-[10px] text-ink/50 uppercase font-black block">
                        {strings.waterLabel}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="w-24 h-3.5 bg-ink/10 rounded-full border border-ink/30 overflow-hidden relative">
                          <div 
                            className="h-full bg-[#00A896] transition-all duration-300"
                            style={{ width: `${camelWater}%` }}
                          ></div>
                        </div>
                        <span className="font-mono text-xs font-black text-ink">{camelWater}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Temperature slider control */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <input 
                        type="range" 
                        min="30" 
                        max="55" 
                        value={heatTemp} 
                        onChange={(e) => setHeatTemp(Number(e.target.value))}
                        className="w-full h-2 bg-ink/10 rounded-lg appearance-none cursor-ew-resize accent-stamp border border-ink/30"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                      <p className="text-[11px] text-ink/75 font-semibold text-left">
                        {heatTemp > 42 ? (
                          <span className="text-stamp font-black flex items-center gap-1">
                            ⚠️ {strings.waterStatusHot}
                          </span>
                        ) : (
                          <span className="text-[#00A896] font-black">
                            ✓ {strings.waterStatusSafe}
                          </span>
                        )}
                      </p>

                      <button
                        onClick={handleQuench}
                        className="w-full sm:w-auto bg-white hover:bg-yellow border-2 border-ink px-4 py-2 rounded-xl text-xs font-display font-black uppercase tracking-wider shadow-[2px_2px_0px_#1D1D1D] active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Droplets className="w-3.5 h-3.5 text-[#00A896]" />
                        <span>{strings.quenchBtn}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STAGE 2 VISUAL: Commission Cut Calculator */}
              {activeStep === 1 && (
                <motion.div
                  key="calc_visual"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-[#FFFBF0] p-5 rounded-2xl border-2 border-ink shadow-[3px_3px_0px_#1D1D1D]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-display font-black text-xs text-ink uppercase tracking-tight flex items-center gap-1.5">
                      <Coins className="w-4 h-4 text-stamp" />
                      <span>{strings.calcHeader}</span>
                    </h4>
                    <span className="font-mono text-xs font-black text-stamp bg-stamp/10 px-2.5 py-0.5 rounded border border-stamp/20 uppercase">
                      30% vs 0%
                    </span>
                  </div>

                  {/* Slider */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-black text-ink/75 mb-1.5">
                        <span className="uppercase tracking-wider">{strings.salesLabel}</span>
                        <span className="text-sm text-stamp font-mono">${salesVolume.toLocaleString()} / mo</span>
                      </div>
                      <input 
                        type="range" 
                        min="500" 
                        max="15000" 
                        step="250"
                        value={salesVolume} 
                        onChange={(e) => setSalesVolume(Number(e.target.value))}
                        className="w-full h-2 bg-ink/10 rounded-lg appearance-none cursor-ew-resize accent-stamp border border-ink/30"
                      />
                    </div>

                    {/* Comparison bars */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      {/* Third party cuts */}
                      <div className="bg-white border-2 border-ink p-3 rounded-xl shadow-[2.5px_2.5px_0px_rgba(29,29,29,0.1)]">
                        <span className="block font-mono text-[9px] uppercase tracking-wider text-ink/40 font-black">
                          {strings.middlemanCut}
                        </span>
                        <span className="block font-display font-black text-lg text-stamp mt-0.5">
                          -${middlemanCutValue.toLocaleString()}
                        </span>
                        <div className="w-full h-2 bg-ink/10 rounded-full mt-2 overflow-hidden">
                          <div className="h-full bg-stamp rounded-full" style={{ width: '30%' }}></div>
                        </div>
                      </div>

                      {/* Camel Studio Keep */}
                      <div className="bg-[#00A896]/10 border-2 border-[#00A896] p-3 rounded-xl shadow-[2.5px_2.5px_0px_rgba(0,168,150,0.15)]">
                        <span className="block font-mono text-[9px] uppercase tracking-wider text-[#00A896] font-black">
                          {strings.camelStudioCut}
                        </span>
                        <span className="block font-display font-black text-lg text-[#00A896] mt-0.5">
                          +$0 (Saved 100%)
                        </span>
                        <div className="w-full h-2 bg-[#00A896]/20 rounded-full mt-2 overflow-hidden">
                          <div className="h-full bg-[#00A896] rounded-full" style={{ width: '100%' }}></div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow border-2 border-ink p-3 rounded-xl flex items-center justify-between shadow-[2px_2px_0px_#1D1D1D] text-xs">
                      <span className="font-display font-black uppercase tracking-tight text-ink">
                        {strings.savingsLabel}
                      </span>
                      <span className="font-mono font-black text-ink text-sm">
                        +${camelStudioSavings.toLocaleString()} / mo 🎉
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STAGE 3 VISUAL: Oasis Unblocker */}
              {activeStep === 2 && (
                <motion.div
                  key="oasis_visual"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-ink text-white p-5 rounded-2xl border-2 border-ink relative overflow-hidden shadow-[3px_3px_0px_#1D1D1D] flex flex-col justify-between"
                >
                  {/* Confetti local element */}
                  <AnimatePresence>
                    {showSplash && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-[#00A896] flex flex-col items-center justify-center p-4 text-center z-30"
                      >
                        <span className="text-4xl animate-bounce">🌴🐫💧🏆</span>
                        <h4 className="font-display font-black text-sm uppercase tracking-wider text-white mt-3">
                          {strings.oasisSuccess}
                        </h4>
                        <p className="text-[10px] text-white/80 max-w-xs mt-1.5 leading-relaxed font-semibold">
                          {strings.blueprintUnlocked}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-display font-black text-sm text-[#FFD166] uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>{oasisUnlocked ? strings.oasisSuccess : strings.activateOasis}</span>
                      </h4>
                      <p className="text-[11px] text-white/60 leading-relaxed max-w-xs font-semibold">
                        {oasisUnlocked 
                          ? strings.blueprintUnlocked 
                          : "Reach the oasis and activate Camel Studio’s zero-middlemen flow."}
                      </p>
                    </div>

                    {!oasisUnlocked ? (
                      <button
                        onClick={handleOasisClick}
                        className="w-full sm:w-auto bg-yellow text-ink border-2 border-ink hover:-translate-y-0.5 active:translate-y-0 px-5 py-3 rounded-xl text-xs font-display font-black uppercase tracking-widest shadow-[3px_3px_0px_#FFF] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>{strings.activateOasis}</span>
                      </button>
                    ) : (
                      <button
                        onClick={handleScrollToProposal}
                        className="w-full sm:w-auto bg-[#00A896] text-white border-2 border-white hover:-translate-y-0.5 active:translate-y-0 px-5 py-3 rounded-xl text-xs font-display font-black uppercase tracking-widest shadow-[3px_3px_0px_#1D1D1D] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>{strings.scrollProposal}</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Stepper controls footer */}
          <div className="flex items-center justify-between border-t-2 border-ink/10 pt-5 mt-6 gap-3">
            <button
              onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className={`px-4 py-2.5 rounded-xl border-2 border-ink text-xs font-display font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_#1D1D1D] active:translate-y-0.5 bg-white ${
                activeStep === 0 ? 'opacity-30 cursor-not-allowed shadow-none active:translate-y-0' : 'hover:bg-[#FFFBF0]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[3]" />
              <span>{strings.back}</span>
            </button>

            {activeStep < 2 ? (
              <button
                onClick={() => setActiveStep(prev => Math.min(2, prev + 1))}
                className="px-5 py-2.5 bg-stamp hover:bg-stamp-hover text-white border-2 border-ink rounded-xl text-xs font-display font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_#1D1D1D] active:translate-y-0.5"
              >
                <span>{strings.next}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            ) : (
              <button
                onClick={() => {
                  setActiveStep(0);
                  setOasisUnlocked(false);
                  setCamelWater(100);
                  setHeatTemp(38);
                }}
                className="px-5 py-2.5 bg-yellow text-ink border-2 border-ink rounded-xl text-xs font-display font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[3px_3px_0px_#1D1D1D] active:translate-y-0.5"
              >
                <span>{strings.restart}</span>
              </button>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: CEO Profile Card */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <motion.div 
            whileHover={{ y: -5 }}
            className="w-full bg-[#FFFBF0] border-4 border-ink rounded-[2.5rem] p-6 shadow-[10px_10px_0px_#00A896] relative overflow-hidden flex flex-col justify-between"
          >
            {/* Visual accent stamp */}
            <div className="absolute -top-3 -right-3 w-16 h-16 bg-[#FF6B35] border-4 border-ink rounded-full rotate-12 flex items-center justify-center text-white font-mono text-[9px] font-black tracking-widest uppercase">
              CEO
            </div>

            <div>
              {/* Profile image container with hand-drawn style */}
              <div className="w-36 h-36 mx-auto rounded-[2rem] border-4 border-ink overflow-hidden bg-[#FFD166] shadow-[4px_4px_0px_#1D1D1D] mb-6 relative group">
                <img 
                  src="https://i.ibb.co/270HMpqb/photo-2026-07-18-00-39-25.jpg" 
                  alt="Salih Yasin, CEO" 
                  className="w-full h-full object-cover grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* CEO Identity */}
              <div className="text-center mb-6">
                <span className="font-mono text-[10px] text-white bg-stamp px-3.5 py-1.5 rounded-full uppercase tracking-wider font-black shadow-[2px_2px_0px_#1D1D1D] border-2 border-ink inline-block">
                  {t.story.ceoTitle}
                </span>
                <h3 className="font-display font-black text-2xl uppercase tracking-tight text-ink mt-3">
                  {t.story.ceoName}
                </h3>
                <p className="text-xs text-ink/70 mt-3 px-3 leading-relaxed font-semibold italic">
                  "{t.story.ceoBio}"
                </p>
              </div>
            </div>

            {/* Social connections desk */}
            <div className="border-t-2 border-ink/10 pt-5 mt-2 space-y-3">
              {/* Quick WhatsApp chat with CEO */}
              <a
                href="https://wa.me/905510919852?text=Hi%20Salih%20Yasin!%20I'm%20visiting%20Camel%20Studio%20and%20I'd%20love%20to%20connect%20with%20you%20about%20building%20my%20business%20tech%20and%20socials."
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#00A896] text-white py-3.5 px-4 rounded-xl font-display font-black text-xs uppercase tracking-widest border-2 border-ink shadow-[3px_3px_0px_#1D1D1D] flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 stroke-[2.5]" />
                <span>{t.story.ceoAction}</span>
              </a>

              {/* CEO social desk links */}
              <div className="grid grid-cols-3 gap-2">
                <a
                  href="https://www.instagram.com/k1ndofthought/?hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white border-2 border-ink py-2.5 rounded-xl flex flex-col items-center justify-center hover:bg-[#FFD166]/20 transition-colors shadow-[2px_2px_0px_#1D1D1D]"
                >
                  <Instagram className="w-4 h-4 text-ink stroke-[2.5]" />
                  <span className="font-mono text-[7.5px] uppercase font-black tracking-tighter text-ink/65 mt-1">Insta</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/k1ndofthought/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white border-2 border-ink py-2.5 rounded-xl flex flex-col items-center justify-center hover:bg-[#FFD166]/20 transition-colors shadow-[2px_2px_0px_#1D1D1D]"
                >
                  <Linkedin className="w-4 h-4 text-ink stroke-[2.5]" />
                  <span className="font-mono text-[7.5px] uppercase font-black tracking-tighter text-ink/65 mt-1">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/k1ndofthought"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white border-2 border-ink py-2.5 rounded-xl flex flex-col items-center justify-center hover:bg-[#FFD166]/20 transition-colors shadow-[2px_2px_0px_#1D1D1D]"
                >
                  <Github className="w-4 h-4 text-ink stroke-[2.5]" />
                  <span className="font-mono text-[7.5px] uppercase font-black tracking-tighter text-ink/65 mt-1">GitHub</span>
                </a>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
