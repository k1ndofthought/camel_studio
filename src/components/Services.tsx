import React from 'react';
import { PhoneCall, Instagram, Check, Sparkles } from 'lucide-react';
import { Language, TranslationSchema } from '../translations';

interface ServicesProps {
  onContactClick: () => void;
  t: TranslationSchema;
  lang: Language;
}

interface LocalizedService {
  id: string;
  title: string;
  desc: string;
  iconName: string;
  benefits: string[];
}

const getLocalizedServices = (lang: Language): LocalizedService[] => [
  {
    id: 'ordering',
    title: lang === 'am' ? 'ቀጥታ ወደ ስልክ ማዘዣ ድረ-ገጾች' : lang === 'tr' ? 'Doğrudan Telefona Sipariş Siteleri' : 'Direct-to-Phone Ordering Sites',
    desc: lang === 'am' ? 'ያለ ምንም ኮሚሽን፣ መካከለኛ አላፊዎች የሉም። የደንበኞችን ጥያቄዎች በማዋቀር በቀጥታ በዋትስአፕ ወደ ስልክዎ የሚልኩ ውብ እና እጅግ ፈጣን የአንድ ገጽ ምናሌዎችን እንገነባለን።' : lang === 'tr' ? 'Komisyon yok, aracı yok. Müşteri taleplerini düzenleyen ve doğrudan WhatsApp üzerinden telefonunuza gönderen güzel, ışık hızında tek sayfalık menüler tasarlıyoruz.' : 'No commissions, no middle-man. We craft beautiful, blazing-fast single-page menus that format customer requests and send them straight to your phone via WhatsApp or Telegram.',
    iconName: 'PhoneCall',
    benefits: lang === 'am' ? [
      '0% ኮሚሽን (ያገኙትን 100% ሙሉ በሙሉ ያቆዩ)',
      'ደንበኞች በ2 መታ ማድረግ ብቻ ያዛሉ (መግባት አያስፈልግም)',
      'የተዋቀሩ መልዕክቶች ወዲያውኑ ወደ ስልክዎ ይገባሉ',
      'ለአከባቢ ዳቦ ቤቶች፣ ካፌዎች፣ ፈጣን ማድረሻዎች እና ሱቆች ፍጹም ነው'
    ] : lang === 'tr' ? [
      '%0 komisyon kesintisi (kazancınızın %100\'ünü kendinizde tutun)',
      'Müşteriler sadece 2 tıklama ile sipariş verir (giriş gerekmez)',
      'Biçimlendirilmiş, yapılandırılmış mesajlar anında sohbetinize ulaşır',
      'Yerel pastaneler, kafeler, kurye hizmetleri ve dükkanlar için idealdir'
    ] : [
      '0% commission cuts (keep 100% of your earnings)',
      'Customers order in 2 simple taps (no login required)',
      'Formatted, structured messages land instantly in your chat',
      'Perfect for local bakeries, cafes, delivery services, and shops'
    ]
  },
  {
    id: 'social',
    title: lang === 'am' ? 'የማህበራዊ ሚዲያ አስተዳደር' : lang === 'tr' ? 'Sosyal Medya Yönetimi' : 'Social Media Management',
    desc: lang === 'am' ? 'ተራ ተመልካቾችን ወደ ታማኝ ደንበኞች ይለውጡ። ማራኪ ይዘቶችን እንነድፋለን፣ ምርጥ የጽሑፍ ቅጂዎችን እንጽፋለን እና የብራንድዎን ታሪክ የሚሸጡ ኦርጋኒክ Reels እና TikToks ቪዲዮዎችን እናስተካክላለን።' : lang === 'tr' ? 'Rastgele gezinenleri sadık müşterilere dönüştürün. Markanızın hikayesini satan estetik akışlar düzenliyor, yüksek kaliteli görseller tasarlıyor, etkileyici metinler yazıyor ve organik Reels/TikTok videoları kurguluyoruz.' : 'Turn casual scrollers into loyal customers. We curate cohesive grids, design high-quality visual content, write evocative copy, and edit organic Reels and TikToks that sell your brand story.',
    iconName: 'Instagram',
    benefits: lang === 'am' ? [
      'ለብራንድዎ ተስማሚ የሆነ ፕሪሚየም የማህበራዊ ሚዲያ ገጽታ',
      'የኦርጋኒክ አልጎሪዝም ግፊቶችን ለመቀስቀስ የተሰሩ የቪዲዮ አርትኦቶች',
      'ለአከባቢ ፍለጋ የተዘጋጁ መግለጫዎች እና የሃሽታግ ስልቶች',
      'ያለ ምንም ጭንቀት ሙሉ ወርሃዊ የይዘት የቀን መቁጠሪያዎች'
    ] : lang === 'tr' ? [
      'Markanız için özel olarak tasarlanmış estetik ve premium akış',
      'Algoritmayı tetiklemek için özel olarak kurgulanmış dikey videolar',
      'Yerel aramaları hedefleyen hazır açıklamalar ve etiket stratejileri',
      'Kafanız rahat bir şekilde tam aylık içerik takvimleri'
    ] : [
      'Cohesive, premium feed aesthetic designed for your brand',
      'Vertical video editing designed to trigger organic algorithmic pushes',
      'Done-for-you captions and hashtag strategies targeting local search',
      'Full monthly content calendars with zero stress on your plate'
    ]
  }
];

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  PhoneCall: PhoneCall,
  Instagram: Instagram,
};

export default function Services({ onContactClick, t, lang }: ServicesProps) {
  const services = getLocalizedServices(lang);

  return (
    <section id="services" className="bg-[#F7C59F]/20 border-t-4 border-b-4 border-ink py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-ink bg-yellow px-4 py-1.5 rounded-full uppercase tracking-widest font-black shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink inline-block">
            {t.services.badge}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-ink mt-6">
            {t.services.title}
          </h2>
          <p className="text-sm md:text-base text-ink/70 max-w-lg mx-auto mt-4 leading-relaxed font-semibold">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || PhoneCall;
            return (
              <div 
                key={service.id} 
                className="bg-white p-8 rounded-[2rem] border-2 border-ink flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-[6px_6px_0px_#1D1D1D] group"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-6">
                    <div className="bg-yellow text-ink p-3 rounded-xl border-2 border-ink shadow-[2px_2px_0px_#1D1D1D] group-hover:bg-stamp group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <h3 className="font-display font-black text-xl text-ink uppercase tracking-tight group-hover:text-stamp transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-ink/75 leading-relaxed mb-6 font-semibold">
                    {service.desc}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-ink/80 font-bold">
                        <span className="mt-0.5 text-teal flex-shrink-0 bg-teal/10 p-0.5 rounded border border-teal/20">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t-2 border-ink/10 pt-5 flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-ink/40">
                    Premium standard
                  </span>
                  <button 
                    onClick={onContactClick}
                    className="text-xs font-black uppercase tracking-wider text-stamp hover:text-stamp-hover flex items-center gap-1 group/btn cursor-pointer"
                  >
                    <span>{t.services.requestBtn}</span>
                    <span className="transition-transform group-hover/btn:translate-x-0.5">→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-[#FFFBF0] rounded-[2rem] border-2 border-ink p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[6px_6px_0px_#1D1D1D]">
          <div className="flex items-center gap-3.5 text-left">
            <span className="text-3xl">🐫</span>
            <div>
              <h4 className="font-display font-black text-sm text-ink uppercase tracking-tight">{t.services.customSetupTitle}</h4>
              <p className="text-xs text-ink/60 mt-0.5 leading-relaxed max-w-lg font-semibold">
                {t.services.customSetupDesc}
              </p>
            </div>
          </div>
          <button
            onClick={onContactClick}
            className="w-full md:w-auto bg-ink text-white px-6 py-4.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-stamp hover:shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shadow-[3px_3px_0px_#1D1D1D]"
          >
            <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{t.services.consultDesk}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
