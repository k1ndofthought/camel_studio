import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy, Send, Sparkles, Briefcase, Calendar } from 'lucide-react';
import { PortfolioItem } from '../types';
import { Language, TranslationSchema } from '../translations';

interface ProposalBuilderProps {
  preselectedItem: PortfolioItem | null;
  onClearPreselected: () => void;
  t: TranslationSchema;
  lang: Language;
}

interface ServiceSelection {
  id: string;
  label: string;
  icon: string;
  priceEstimate: string;
}

const getLocalizedServiceOptions = (lang: Language): ServiceSelection[] => [
  { 
    id: 'ordering', 
    label: lang === 'am' ? 'ቀጥታ የስልክ ማዘዣ ድረ-ገጽ' : lang === 'tr' ? 'Doğrudan Sipariş Sitesi' : 'Direct Ordering Website', 
    icon: '🐫', 
    priceEstimate: lang === 'am' ? 'ያለ ኮሚሽን የሚሰራ' : lang === 'tr' ? 'Komisyonsuz Şablon' : 'Commission-Free Template' 
  },
  { 
    id: 'social', 
    label: lang === 'am' ? 'የማህበራዊ ሚዲያ አስተዳደር' : lang === 'tr' ? 'Sosyal Medya Yönetimi' : 'Social Media Management', 
    icon: '📸', 
    priceEstimate: lang === 'am' ? 'የወር የይዘት አርትኦት' : lang === 'tr' ? 'Aylık Akış Yönetimi' : 'Full Monthly Curation' 
  }
];

export default function ProposalBuilder({ preselectedItem, onClearPreselected, t, lang }: ProposalBuilderProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>(['ordering']);
  const [timeline, setTimeline] = useState<string>('classic');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [copied, setCopied] = useState(false);

  const servicesOptions = getLocalizedServiceOptions(lang);

  // If the user selected a similar integration from portfolio, pre-fill matching capabilities
  useEffect(() => {
    if (preselectedItem) {
      setBusinessName('');
      setBusinessType('');
      if (preselectedItem.category === 'ordering') {
        setSelectedServices(['ordering']);
      } else if (preselectedItem.category === 'social') {
        setSelectedServices(['social']);
      }
    }
  }, [preselectedItem]);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) 
        ? prev.filter(s => s !== id) 
        : [...prev, id]
    );
  };

  const getTimelineLabel = () => {
    switch(timeline) {
      case 'express': 
        return lang === 'am' ? 'ፈጣን ዝግጅት (1-2 ሳምንት) ⚡' : lang === 'tr' ? 'Hızlı Teslimat (1-2 hafta) ⚡' : 'Express Delivery (1-2 weeks) ⚡';
      case 'classic': 
        return lang === 'am' ? 'መደበኛ ዝግጅት (3-4 ሳምንት) 🐫' : lang === 'tr' ? 'Standart Teslimat (3-4 hafta) 🐫' : 'Standard Launch (3-4 weeks) 🐫';
      case 'growth': 
        return lang === 'am' ? 'ጥልቅ እድገት (6+ ሳምንት) 📈' : lang === 'tr' ? 'Derinlemesine Büyüme (6+ hafta) 📈' : 'Deep Horizon Growth (6+ weeks) 📈';
      default: 
        return lang === 'am' ? 'መደበኛ ዝግጅት (3-4 ሳምንት)' : lang === 'tr' ? 'Standart Teslimat (3-4 hafta)' : 'Standard Launch (3-4 weeks)';
    }
  };

  // Compile the text block that represents the WhatsApp inquiry
  const compileProposalText = () => {
    const servicesText = selectedServices.map(id => {
      const opt = servicesOptions.find(o => o.id === id);
      return `• ${opt?.label || id}`;
    }).join('\n');

    const headingText = lang === 'am' ? 'ሰላም ካመል ስቱዲዮ! 🐫' : lang === 'tr' ? 'Merhaba Camel Studio! 🐫' : 'Hey Camel Studio! 🐫';
    const introText = lang === 'am' 
      ? 'ከድረ-ገጽዎ ላይ የፕሮጀክት ዝርዝር አዘጋጅቻለሁ። የስራ ዝርዝራችን የሚከተለው ነው፡' 
      : lang === 'tr' 
      ? 'Web sitenizden bir proje taslağı oluşturdum, uygunluğunuzu kontrol etmek isterim. İş detaylarımız aşağıdadır:' 
      : 'I just configured a project outline on your website desk and would love to check your availability. Here is our business scope:';
    
    const busNameLabel = lang === 'am' ? 'የድርጅት ስም' : lang === 'tr' ? 'İşletme Adı' : 'Business Name';
    const busNicheLabel = lang === 'am' ? 'የስራ ዘርፍ' : lang === 'tr' ? 'Sektör' : 'Niche/Focus';
    const timelineLabelStr = lang === 'am' ? 'የሚፈለግበት ጊዜ' : lang === 'tr' ? 'İstenen Teslim Süresi' : 'Desired Timeline';
    const requestedLabelStr = lang === 'am' ? 'የተጠየቁ አገልግሎቶች' : lang === 'tr' ? 'Talep Edilen Hizmetler' : 'Requested Orchestrations';
    const blueprintRefStr = lang === 'am' ? 'የወሰድነው ምሳሌ' : lang === 'tr' ? 'Örnek Alınan Tasarım' : 'Blueprint Reference';
    const footerStr = lang === 'am' 
      ? 'ስብሰባ አድርገን የምንጀምርበትን ጊዜ ለማመቻቸት መቼ እንደሚመችዎት ያሳውቁኝ። እናመሰግናለን!' 
      : lang === 'tr' 
      ? 'Detayları görüşmek ve projemizi başlatmak için ne zaman uygun olacağınızı bildirebilirsiniz. Teşekkürler!' 
      : 'Let me know when we can set up a quick brief to run through options and launch our blueprint!';

    return `${headingText}

${introText}

🏢 *${busNameLabel}:* ${businessName || (lang === 'am' ? 'ያልተገለጸ' : lang === 'tr' ? 'Belirtilmedi' : 'To Be Declared')}
🍞 *${busNicheLabel}:* ${businessType || (lang === 'am' ? 'የአከባቢ ንግድ' : lang === 'tr' ? 'Yerel İşletme' : 'Local Commerce')}
🗓️ *${timelineLabelStr}:* ${getTimelineLabel()}

🛠️ *${requestedLabelStr}:*
${servicesText || (lang === 'am' ? '• አጠቃላይ ማማከር' : lang === 'tr' ? '• Özel Danışmanlık Talebi' : '• Custom Consultation Inquiry')}

${preselectedItem ? `🎯 *${blueprintRefStr}:* Inspired by your "${preselectedItem.name}" design.\n` : ''}
${footerStr}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(compileProposalText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDispatch = () => {
    const text = encodeURIComponent(compileProposalText());
    window.open(`https://wa.me/905510919852?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-6 border-t-4 border-ink bg-white relative">
      <div className="absolute top-12 left-12 w-24 h-24 rounded-full border-2 border-dashed border-ink/10 -z-10 hidden md:block"></div>
      
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-white bg-[#00A896] px-4 py-1.5 rounded-full uppercase tracking-widest font-black shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink inline-block">
            {t.proposal.badge}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-ink mt-6">
            {t.proposal.title}
          </h2>
          <p className="text-sm md:text-base text-ink/70 max-w-md mx-auto mt-4 leading-relaxed font-semibold">
            {t.proposal.subtitle}
          </p>
        </div>

        {/* Highlight if referenced from Portfolio */}
        <AnimatePresence>
          {preselectedItem && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="mb-8 p-4 bg-yellow/30 border-2 border-ink rounded-xl max-w-2xl mx-auto flex items-center justify-between gap-4 text-left shadow-[3px_3px_0px_#1D1D1D]"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">🎯</span>
                <p className="text-xs text-ink leading-relaxed font-semibold">
                  {t.proposal.preselectedAlert} <strong className="font-black text-stamp">"{preselectedItem.name}"</strong>. We have pre-configured matching capabilities.
                </p>
              </div>
              <button 
                onClick={onClearPreselected}
                className="text-[10px] font-mono uppercase font-black underline hover:text-stamp-hover text-ink cursor-pointer flex-shrink-0"
              >
                {t.proposal.reset}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left panel selector forms */}
          <div className="lg:col-span-7 bg-[#FFFBF0] border-2 border-ink p-6 md:p-8 rounded-[2rem] flex flex-col justify-between shadow-[8px_8px_0px_#1D1D1D]">
            <div className="space-y-6">
              {/* Step 1: Select services */}
              <div>
                <h3 className="font-display font-black text-xs text-ink/40 uppercase tracking-widest mb-3.5 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-stamp stroke-[2.5]" />
                  <span>{t.proposal.capabilitiesHeader}</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {servicesOptions.map(opt => {
                    const isSelected = selectedServices.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleService(opt.id)}
                        className={`p-4 rounded-xl border-2 text-left flex items-start gap-3 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-yellow/40 border-ink shadow-[3px_3px_0px_#1D1D1D]'
                            : 'bg-white border-ink/25 hover:border-ink shadow-[3px_3px_0px_rgba(29,29,29,0.05)]'
                        }`}
                      >
                        <span className="text-2xl mt-0.5">{opt.icon}</span>
                        <div>
                          <h4 className="font-display font-black text-xs text-ink uppercase tracking-tight">{opt.label}</h4>
                          <p className="text-[10px] text-ink/60 mt-0.5 font-black">{opt.priceEstimate}</p>
                        </div>
                        {isSelected && (
                          <div className="ml-auto w-4.5 h-4.5 rounded-full bg-stamp text-white flex items-center justify-center border border-ink">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Choose timeline */}
              <div>
                <h3 className="font-display font-black text-xs text-ink/40 uppercase tracking-widest mb-3.5 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-stamp stroke-[2.5]" />
                  <span>{t.proposal.timelineHeader}</span>
                </h3>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'express', label: t.proposal.timelineExpress, sub: t.proposal.timelineExpressSub },
                    { id: 'classic', label: t.proposal.timelineClassic, sub: t.proposal.timelineClassicSub },
                    { id: 'growth', label: t.proposal.timelineCustom, sub: t.proposal.timelineCustomSub }
                  ].map(tItem => {
                    const isSelected = timeline === tItem.id;
                    return (
                      <button
                        key={tItem.id}
                        type="button"
                        onClick={() => setTimeline(tItem.id)}
                        className={`p-3.5 rounded-xl border-2 text-center flex flex-col items-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-stamp text-white border-ink shadow-[3px_3px_0px_#1D1D1D]'
                            : 'bg-white text-ink border-ink/25 hover:border-ink shadow-[3px_3px_0px_rgba(29,29,29,0.05)]'
                        }`}
                      >
                        <span className="font-display font-black text-xs uppercase tracking-tight">{tItem.label}</span>
                        <span className={`font-mono text-[9px] mt-0.5 font-black ${isSelected ? 'text-[#FFFBF0]' : 'text-ink/60'}`}>
                          {tItem.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Business Context */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-display font-black text-xs text-ink/50 uppercase mb-2 tracking-wider">
                    {t.proposal.brandNameLabel}
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-white border-2 border-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stamp font-semibold shadow-[3px_3px_0px_#1D1D1D]"
                    placeholder="E.g. Camel Bakery"
                  />
                </div>
                <div>
                  <label className="block font-display font-black text-xs text-ink/50 uppercase mb-2 tracking-wider">
                    {t.proposal.nicheLabel}
                  </label>
                  <input
                    type="text"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full bg-white border-2 border-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stamp font-semibold shadow-[3px_3px_0px_#1D1D1D]"
                    placeholder="E.g. Organic Bakery"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 border-t-2 border-ink/10 pt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleDispatch}
                className="w-full bg-stamp hover:bg-stamp-hover text-white py-4.5 rounded-xl font-display font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[4px_4px_0px_#1D1D1D] border-2 border-ink"
              >
                <span>{t.proposal.dispatchBtn}</span>
                <Send className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>

          {/* Right panel live preview compiled slip */}
          <div className="lg:col-span-5 bg-ink text-[#FFFBF0] border-2 border-ink rounded-[2rem] p-5 md:p-6 flex flex-col justify-between shadow-[8px_8px_0px_#00A896] font-mono text-xs leading-relaxed">
            <div>
              <div className="flex items-center justify-between border-b-2 border-white/10 pb-4.5 mb-4.5 text-[9px] uppercase font-bold text-white/40">
                <span>{t.proposal.inquiryTitle}</span>
                <span className="flex items-center gap-1 text-stamp">
                  <Sparkles className="w-3 h-3 stroke-[2.5]" />
                  <span>Realtime Markdown</span>
                </span>
              </div>

              <div className="whitespace-pre-wrap max-h-80 overflow-y-auto pr-2 custom-scrollbar text-[#A5C3AB]">
                {compileProposalText()}
              </div>
            </div>

            <div className="border-t-2 border-white/10 pt-5 mt-6 flex items-center justify-between gap-4">
              <button
                onClick={handleCopy}
                className="text-[11px] font-sans font-black uppercase tracking-wider hover:text-white text-[#FFD166] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00A896] stroke-[3]" />
                    <span>{t.proposal.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.proposal.copyBtn}</span>
                  </>
                )}
              </button>
              <span className="text-[9px] uppercase tracking-wider text-white/40 font-black">
                {t.proposal.responseLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
