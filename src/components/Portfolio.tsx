import React, { useState } from 'react';
import { PortfolioItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ArrowUpRight, TrendingUp, Sparkles } from 'lucide-react';
import { Language, TranslationSchema } from '../translations';

interface PortfolioProps {
  onQuoteWithItem: (item: PortfolioItem) => void;
  t: TranslationSchema;
  lang: Language;
}

const getLocalizedPortfolio = (lang: Language): PortfolioItem[] => [
  {
    id: 'dr-izu',
    name: lang === 'am' ? 'ዶ/ር ኢዙ ኢስታንቡል ቲክቶክ' : lang === 'tr' ? 'Dr. Izu İstanbul TikTok' : 'Dr. Izu Istanbul TikTok',
    category: 'social',
    desc: lang === 'am' ? 'በኢስታንቡል ውስጥ ለሚገኝ ታዋቂ ክሊኒክ በቲክቶክ ላይ ፈጣን የቫይራል ዕድገት።' : lang === 'tr' ? 'İstanbul\'daki seçkin bir klinik markası için TikTok üzerinde hızlı organik büyüme.' : 'Rapid viral authority growth on TikTok for a premier clinical brand in Istanbul.',
    longDesc: lang === 'am' 
      ? 'ዶ/ር ኢዙ ኢስታንቡል በአጭር ቪዲዮዎች አማካኝነት ታካሚዎችን ማፍራት ፈልገው ነበር። እኛም ፈጣን የቲክቶክ የቫይራል ዕድገት ስትራቴጂ ነደፍን። በምርት አርትኦት እና በባለሙያ ይዘት፣ በአንድ ወር ውስጥ ብቻ ከ10,000 በላይ ተከታዮችን አፍርተን በአንድ ቪዲዮ ከ300k በላይ እይታዎችን አግኝተናል።'
      : lang === 'tr' 
      ? 'Dr. Izu İstanbul dikey videolarla klinikleri için organik etkileşim yakalamak istiyordu. Profesyonel dikey video kurguları ve viral kancalar kullanarak hesabı sadece bir ayda 10.000 takipçiye ulaştırdık ve tek bir videoda 300.000\'den fazla organik izlenme sağladık.'
      : 'Dr. Izu Istanbul wanted to capture organic dental/clinical branding on shortform video. We designed a rapid TikTok growth strategy. Through creative vertical video edits and strong hooks, we scaled the account to 10k+ followers in just one month and pushed a single hero video to over 300,000 views organically.',
    link: 'https://www.tiktok.com/@dr.izu.istanbul',
    results: lang === 'am' ? 'በ30 ቀናት ውስጥ ከ10,000 በላይ ተከታዮችን እና በአንድ ቪዲዮ ላይ 300,000+ እይታዎችን አግኝቷል።' : lang === 'tr' ? '30 günde 10.000+ organik takipçi ve tek bir videoda 300.000+ izlenme.' : 'Gained 10,000+ followers in 30 days and hit 300,000+ views on a single hero video.',
    stats: [
      { label: lang === 'am' ? 'የተከታዮች ዕድገት' : lang === 'tr' ? 'Takipçi Artışı' : 'Follower Growth', value: '10k+' },
      { label: lang === 'am' ? 'የቪዲዮ እይታዎች' : lang === 'tr' ? 'Video İzlenme' : 'Video Views', value: '300k+' },
      { label: lang === 'am' ? 'ኦርጋኒክ ትራፊክ' : lang === 'tr' ? 'Organik Erişim' : 'Organic Traffic', value: '100%' }
    ],
    tags: ['TikTok Curation', 'Shortform Editing', 'Viral Strategy'],
    mockupText: lang === 'am' 
      ? `✨ ዶ/ር ኢዙ ኢስታንቡል የቲክቶክ ስኬት\n----------------------------------\n📱 አካውንት: @dr.izu.istanbul\n🎥 የአንድ ቪዲዮ እይታዎች: 300k+ (ኦርጋኒክ)\n📈 በአንድ ወር ውስጥ የተከታዮች ዕድገት: 10k+\n----------------------------------\n🎯 የስኬት ሚስጥር: ምርጥ የቪዲዮ አርትኦት፣ ትኩረት የሚስቡ ርዕሶች እና ጠቃሚ የጥርስ ጤና ማብራሪያዎች።`
      : lang === 'tr'
      ? `✨ DR. IZU ISTANBUL TIKTOK BAŞARISI\n----------------------------------\n📱 Hesap: @dr.izu.istanbul\n🎥 Tek Video İzlenme: 300k+ (Organik)\n📈 1 Ayda Takipçi Artışı: 10k+\n----------------------------------\n🎯 Viral Sırrı: Güçlü video kancaları, estetik dikey montajlar ve bilgilendirici tıbbi açıklamalar.`
      : `✨ DR. IZU ISTANBUL TIKTOK SUCCESS\n----------------------------------\n📱 Handle: @dr.izu.istanbul\n🎥 Single Video Views: 300k+ (Organic)\n📈 Followers in a Month: 10k+\n----------------------------------\n🎯 Viral Recipe: Clean video hooks, professional vertical edits, and highly engaging clinical explanations.`
  },
  {
    id: 'camel-bakery',
    name: lang === 'am' ? 'የካመል ዳቦ ቤት ማዘዣ' : lang === 'tr' ? 'Camel Pastanesi Sipariş' : 'Camel Bakery Preorders',
    category: 'ordering',
    desc: lang === 'am' ? 'ለአከባቢው ኦርጋኒክ ኬኮች እና ዳቦዎች የተሰራ የቅድመ-ትዕዛዝ ድረ-ገጽ።' : lang === 'tr' ? 'Yerel el yapımı pastane ürünleri için sıcak tonlarda tasarlanmış ön sipariş uygulaması.' : 'A gorgeous, warm sandy-colored preorder slip web application built for local organic pickup.',
    longDesc: lang === 'am'
      ? 'የካመል ዳቦ ቤት ከተጨማሪ የኮሚሽን ክፍያዎች ለመዳን ፈልጎ ነበር። እኛም ደንበኞች በ2 መታ ማድረግ ብቻ አዝዘው በቀጥታ ወደ ባለቤቱ ዋትስአፕ የትዕዛዝ ወረቀት የሚልክ ዘመናዊ መተግበሪያ ሰራንላቸው።'
      : lang === 'tr'
      ? 'Camel Pastanesi aracı yemek platformlarına komisyon ödemekten kurtulmak istiyordu. Müşterilerin sadece 2 tıklama ile sipariş verip doğrudan WhatsApp üzerinden fırına sipariş fişi gönderebildiği harika bir uygulama geliştirdik.'
      : 'Camel & Co. Bakery wanted to escape high commission cuts from third-party marketplace food apps. We designed an extremely responsive, lightweight ordering app. Customers can pick their items and checkout a structured order directly to the head baker\'s WhatsApp in seconds.',
    link: '#',
    results: lang === 'am' ? 'የቅድመ-ትዕዛዝ ሽያጭ በ32% ጨምሯል፣ የኮሚሽን ክፍያ ሙሉ በሙሉ ቀርቷል።' : lang === 'tr' ? 'Ön sipariş hacminde %32 artış sağlandı ve komisyon giderleri sıfıra indirildi.' : 'Increased preorder volume by 32% while fully eliminating external marketplace commission fees.',
    stats: [
      { label: lang === 'am' ? 'የሽያጭ ጭማሪ' : lang === 'tr' ? 'Satış Artışı' : 'Sales Increase', value: '+32%' },
      { label: lang === 'am' ? 'የዳነ ኮሚሽን' : lang === 'tr' ? 'Tasarruf' : 'Commission Saved', value: '$1,200/mo' },
      { label: lang === 'am' ? 'ትዕዛዝ አፈጻጸም' : lang === 'tr' ? 'Sipariş Süresi' : 'Customer Checkout', value: '2 Taps' }
    ],
    tags: ['WhatsApp Shop', 'Responsive', 'Commission-Free'],
    mockupText: `📋 *CAMEL BAKERY ORDER SLIP*
----------------------------------
👤 *Name:* Sarah Jenkins
🚚 *Type:* Shop Pickup (10:30 AM)
----------------------------------
🛒 *Items:*
• 1x Sourdough Country Loaf ($8.50)
• 2x Almond Croissant ($4.50/ea)
----------------------------------
💰 *Total:* $17.50`
  },
  {
    id: 'midnight-brew',
    name: lang === 'am' ? 'የሚድናይት ቡና ማድረሻ' : lang === 'tr' ? 'Midnight Kahve Sipariş' : 'Midnight Coffee Delivery',
    category: 'ordering',
    desc: lang === 'am' ? 'በከተማ መሃል ለሚገኙ ፈጣን የቡና ማድረሻዎች የተነደፈ ዘመናዊ ጥቁር-ገጽታ ምናሌ።' : lang === 'tr' ? 'Finans merkezinde hızlı kahve teslimatları için tasarlanmış şık koyu mod menüsü.' : 'Sleek dark-mode menu designed for fast-paced espresso deliveries in financial centers.',
    longDesc: lang === 'am'
      ? 'በከተማ ውስጥ የሚገኝ ትልቅ ካፌ በአቅራቢያ ላሉ ሰራተኞች በቀጥታ ማድረስ ፈልጎ ነበር። እኛም በሰከንዶች ውስጥ የሚከፈት፣ የቢሮ ቁጥራቸውን በራስ-ሰር የሚመዘግብ እና የተዋቀረ ትዕዛዝ ወደ ባሬስታው ታብሌት የሚልክ መተግበሪያ ሰራን።'
      : lang === 'tr'
      ? 'Şehir merkezindeki bir kahve dükkanı plazalara hızlı teslimat yapmak istiyordu. Baristanın tabletine anında yapılandırılmış sipariş gönderen, 0.4 saniyede yüklenen dikey bir menü kurguladık.'
      : 'A downtown cafe wanted to serve nearby high-rise corporate offices directly. We designed a rapid-fire ordering screen that loads in under 0.4 seconds, tracks customer office numbers automatically, and channels structured delivery sheets to the barista’s Telegram.',
    link: '#',
    results: lang === 'am' ? 'በመጀመሪያው ወር ውስጥ 450+ ተደጋጋሚ ትዕዛዞች ተደርገዋል።' : lang === 'tr' ? 'İlk ayda 450+ tekrarlanan ofis siparişi sağlandı.' : 'Drove 450+ recurring office orders within the very first month of deployment.',
    stats: [
      { label: lang === 'am' ? 'የመጫኛ ፍጥነት' : lang === 'tr' ? 'Yüklenme Hızı' : 'Load Time', value: '0.4s' },
      { label: lang === 'am' ? 'ወርሃዊ ትዕዛዞች' : lang === 'tr' ? 'Aylık Sipariş' : 'Monthly Orders', value: '450+' },
      { label: lang === 'am' ? 'ተደጋጋሚ ደንበኞች' : lang === 'tr' ? 'Geri Dönüş' : 'Repeat Customers', value: '78%' }
    ],
    tags: ['Fast Load', 'Telegram Bot', 'Local Delivery'],
    mockupText: `☕️ *MIDNIGHT BARISTA ALERT*
----------------------------------
🏢 *Office:* Apex Towers, Floor 12
👤 *Client:* Alex Mercer
----------------------------------
⚡️ *Order:*
• 2x Double Macchiato ($3.50/ea)
• 1x Flat White - Whole Milk ($4.50)
----------------------------------
💰 *Total Order:* $11.50`
  }
];

export default function Portfolio({ onQuoteWithItem, t, lang }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { id: 'all', label: lang === 'am' ? 'ሁሉንም ሥራዎች' : lang === 'tr' ? 'Tüm Çalışmalar' : 'All Works' },
    { id: 'ordering', label: lang === 'am' ? 'የማዘዣ ገጾች' : lang === 'tr' ? 'Sipariş Siteleri' : 'Ordering Sites' },
    { id: 'social', label: lang === 'am' ? 'ማህበራዊ ሚዲያ' : lang === 'tr' ? 'Sosyal Medya' : 'Social Curation' }
  ];

  const portfolioData = getLocalizedPortfolio(lang);

  const filteredItems = activeCategory === 'all' 
    ? portfolioData 
    : portfolioData.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <span className="font-mono text-xs text-white bg-teal px-4 py-1.5 rounded-full uppercase tracking-widest font-black shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink inline-block">
          {t.portfolio.badge}
        </span>
        <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-ink mt-6">
          {t.portfolio.title}
        </h2>
        <p className="text-sm md:text-base text-ink/70 max-w-md mx-auto mt-4 leading-relaxed font-semibold">
          {t.portfolio.subtitle}
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3.5 mt-10">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-display font-black uppercase tracking-wider border-2 border-ink transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-stamp text-white shadow-[3px_3px_0px_#1D1D1D]'
                  : 'bg-white text-ink/80 hover:bg-[#FFD166]/20 shadow-[3px_3px_0px_rgba(29,29,29,0.15)] hover:shadow-[3px_3px_0px_#1D1D1D]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Projects */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FFFBF0] border-2 border-ink rounded-[2rem] p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 shadow-[6px_6px_0px_#1D1D1D] hover:shadow-[6px_6px_0px_#FFD166] cursor-pointer group"
              onClick={() => setSelectedItem(item)}
            >
              <div>
                {/* Header Category and Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[9px] uppercase tracking-wider font-black text-[#00A896] bg-[#00A896]/10 px-2.5 py-1 rounded-md border border-[#00A896]/30">
                    {item.category === 'ordering' ? (lang === 'am' ? 'የማዘዣ መተግበሪያ' : lang === 'tr' ? 'Sipariş Uygulaması' : 'Ordering App') : (lang === 'am' ? 'ማህበራዊ ሚዲያ' : lang === 'tr' ? 'Sosyal Medya' : 'Social Content')}
                  </span>
                  
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-ink shadow-[2px_2px_0px_#1D1D1D] flex items-center justify-center text-ink group-hover:bg-stamp group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                <h3 className="font-display font-black text-lg text-ink group-hover:text-stamp transition-colors uppercase tracking-tight">
                  {item.name}
                </h3>
                <p className="text-xs md:text-sm text-ink/70 mt-2 mb-6 line-clamp-2 leading-relaxed font-semibold">
                  {item.desc}
                </p>
              </div>

              <div>
                {/* Bento metrics mini-panel */}
                <div className="bg-white p-3 rounded-xl border-2 border-ink mb-5 flex items-center justify-between gap-2 shadow-[2px_2px_0px_#1D1D1D]">
                  <span className="font-mono text-[10px] uppercase font-black text-ink/40">Outcome:</span>
                  <span className="text-xs font-display font-black text-stamp flex items-center gap-1 uppercase">
                    <TrendingUp className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{item.stats[0]?.value} {item.stats[0]?.label}</span>
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {item.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="font-mono text-[9px] text-ink/70 bg-white border border-ink/20 px-2.5 py-1 rounded-md font-bold">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-[10px] font-display font-black uppercase tracking-widest text-ink group-hover:text-stamp flex items-center gap-1 mt-5">
                  <Eye className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{t.portfolio.inspect}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Blueprint Inspect Drawer overlay */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 bg-ink/60 backdrop-blur-xs z-50 flex items-center justify-end">
            {/* Clickable backdrop */}
            <div 
              className="absolute inset-0 cursor-zoom-out" 
              onClick={() => setSelectedItem(null)}
            ></div>

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 200 }}
              className="relative w-full max-w-xl h-full bg-white border-l-4 border-ink shadow-[-10px_0px_0px_#FF6B35] p-6 md:p-10 flex flex-col justify-between overflow-y-auto z-10"
            >
              <div>
                {/* Top utilities */}
                <div className="flex items-center justify-between border-b-2 border-ink/10 pb-6 mb-8">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🐫</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink/40 font-black">
                      Case Inspection Desk
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-1.5 rounded-full hover:bg-yellow border-2 border-ink shadow-[2px_2px_0px_#1D1D1D] active:translate-y-0.5 bg-white transition-all text-ink cursor-pointer"
                    aria-label="Close panel"
                  >
                    <X className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>

                {/* Blueprint details */}
                <div className="space-y-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest font-black text-stamp bg-stamp/10 px-2.5 py-1.5 rounded-md border border-stamp/30 inline-block">
                      {selectedItem.category.toUpperCase()} PROJECT BLUEPRINT
                    </span>
                    <h3 className="font-display font-black text-2xl md:text-4xl text-ink uppercase tracking-tight mt-4">
                      {selectedItem.name}
                    </h3>
                    <p className="text-sm text-ink/70 mt-3 leading-relaxed font-semibold">
                      {selectedItem.longDesc}
                    </p>
                  </div>

                  {/* High outcome bento cells */}
                  <div>
                    <h4 className="font-display font-black text-xs text-ink/40 uppercase tracking-wider mb-4">
                      Verified Client Metrics
                    </h4>
                    <div className="grid grid-cols-3 gap-3.5">
                      {selectedItem.stats.map((stat, idx) => (
                        <div key={idx} className="bg-white border-2 border-ink p-3.5 rounded-2xl shadow-[4px_4px_0px_#FFD166] text-center">
                          <span className="block font-display font-black text-base md:text-xl text-stamp uppercase">
                            {stat.value}
                          </span>
                          <span className="block font-mono text-[8px] uppercase text-ink/60 mt-1 leading-tight font-black">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech specs */}
                  <div>
                    <h4 className="font-display font-black text-xs text-ink/40 uppercase tracking-wider mb-3">
                      Core Blueprint Details
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.tags.map((tag, idx) => (
                        <span key={idx} className="font-mono text-xs text-ink bg-[#FFFBF0] border-2 border-ink px-2.5 py-1 rounded-lg font-black">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Realtime Chat Formatting Slip */}
                  {selectedItem.mockupText && (
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <h4 className="font-display font-black text-xs text-ink/40 uppercase tracking-wider">
                          Actual Text Payload Transmitted
                        </h4>
                        <span className="font-mono text-[8px] text-stamp font-black uppercase bg-stamp/10 px-2 py-0.5 rounded border border-stamp/20">
                          Zero-Fee Slip
                        </span>
                      </div>
                      <div className="bg-ink text-[#FFFBF0] font-mono text-[10px] md:text-xs p-4.5 rounded-xl border-2 border-ink whitespace-pre-wrap leading-relaxed shadow-[4px_4px_0px_#1D1D1D] max-h-56 overflow-y-auto">
                        {selectedItem.mockupText}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Drawer footer interactions */}
              <div className="border-t-2 border-ink/10 pt-6 mt-10 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    onQuoteWithItem(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="flex-1 bg-stamp text-white font-display font-black uppercase tracking-widest py-4 px-6 rounded-xl text-xs hover:-translate-y-0.5 active:translate-y-0 border-2 border-ink shadow-[4px_4px_0px_#1D1D1D] flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <Sparkles className="w-4 h-4 stroke-[2.5]" />
                  <span>Request Setup</span>
                </button>
                <button
                  onClick={() => {
                    // Quick WhatsApp contact regarding this blueprint
                    const text = encodeURIComponent(`Hey Camel Studio! I'm reviewing your "${selectedItem.name}" blueprint and I would love to build something similar for my business.`);
                    window.open(`https://wa.me/905510919852?text=${text}`, '_blank');
                  }}
                  className="border-2 border-ink text-ink bg-yellow hover:-translate-y-0.5 active:translate-y-0 py-4 px-5 rounded-xl text-xs font-display font-black uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer shadow-[4px_4px_0px_#1D1D1D] transition-all"
                >
                  <span>WhatsApp Chat</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
