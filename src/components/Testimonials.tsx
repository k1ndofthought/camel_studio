import React from 'react';
import { Star } from 'lucide-react';
import { Language, TranslationSchema } from '../translations';
import { Testimonial } from '../types';

interface TestimonialsProps {
  t: TranslationSchema;
  lang: Language;
}

const getLocalizedTestimonials = (lang: Language): Testimonial[] => [
  {
    id: '1',
    quote: lang === 'am' 
      ? 'የቅድመ-ትዕዛዝ የዳቦ ሽያጭ መጠናችን በአጭር ጊዜ ውስጥ በ30% አድጓል። ደንበኞቻችን ያለ ምንም መግባት በ2 መታ ማድረግ ብቻ መግዛታቸውን ወድደውታል። ማድረሻዎች የእኛን ትርፍ ሳይቀንሱብን ገቢያችን ከምንጊዜውም የተሻለ ሆኗል።'
      : lang === 'tr'
      ? 'Ön sipariş fırın ürünleri hacmimiz neredeyse anında %30 arttı. Müşteriler giriş yapma derdi olmadan sadece iki tıklama ile sipariş vermeyi çok seviyor. Komisyoncu platformlar kârımızdan kesmediği için kazancımız hiç bu kadar iyi olmamıştı.'
      : 'Our preorder sourdough volume shot up 30% almost instantly. Regulars love that they can book their loaves in two taps with no login nonsense. Our margins have never been better now that delivery portals aren’t biting off chunks.',
    author: 'Sarah Jenkins',
    role: lang === 'am' ? 'መስራች እና ዋና ጋጋሪ' : lang === 'tr' ? 'Kurucu ve Şef Fırıncı' : 'Founder & Head Baker',
    business: 'Camel & Co. Bakery',
    rating: 5
  },
  {
    id: '2',
    quote: lang === 'am'
      ? 'የካመል ስቱዲዮ የቡና ቤታችንን የስራ ፍሰት ቀልጣፋ አድርጎታል። ትዕዛዞችን በቀጥታ በቴሌግራም ቻናላችን እናገኛለን። በአቅራቢያ ያሉ ሰራተኞች በቀጥታ ያዛሉ፣ እና እኛ $0 የኮሚሽን ክፍያ እንከፍላለን።'
      : lang === 'tr'
      ? 'Camel Studio tam anlamıyla kahve dükkanımızın akışını yönetiyor. Siparişleri doğrudan ekip Telegram kanalımızda alıyoruz. Yakındaki plazalardan müşteriler tepsilerce sipariş veriyor ve biz kurye platformlarına $0 komisyon ödüyoruz.'
      : 'Camel Studio literally keeps our coffee shop flowing. We get orders directly inside our team Telegram channel. Customers in nearby corporate high-rises are ordering entire trays, and we pay $0 in food delivery commissions.',
    author: 'Emre Tekin',
    role: lang === 'am' ? 'የስራዎች ዳይሬክተር' : lang === 'tr' ? 'Operasyon Direktörü' : 'Operations Director',
    business: 'Midnight Brew Coffee',
    rating: 5
  },
  {
    id: '3',
    quote: lang === 'am'
      ? 'የማህበራዊ ሚዲያ ስራቸው ድንቅ ነው። የብራንዳችንን እውነተኛ ገጽታ በትክክል አስተላልፈውልናል። ከ20 በላይ ላይክ ለማግኘት ከምንታገልበት ተነስተን ቪዲዮዎቻችን 100k እይታዎችን አግኝተዋል፣ ይህም በቀጥታ ደንበኞችን አምጥቶልናል።'
      : lang === 'tr'
      ? 'Sosyal medya yönetimleri birinci sınıf. Kumaşlarımızın dokusunu tam olarak yansıttılar. Önceden 20 beğeni almakta zorlanırken, şimdi videolarımız 100 binin üzerinde izleniyor ve müşteriler doğrudan Instagram sayfamızı görüp geliyor.'
      : 'Their social media curation is top-tier. They captured our raw fabric feel perfectly. We went from struggling to get 20 likes to having reels hit 100k views, bringing in customers who directly cite our Instagram page.',
    author: 'Lina Vance',
    role: lang === 'am' ? 'የፈጠራ ዳይሬክተር' : lang === 'tr' ? 'Kreatif Direktör' : 'Creative Director',
    business: 'Zenith Minimalist Apparel',
    rating: 5
  }
];

export default function Testimonials({ t, lang }: TestimonialsProps) {
  const testimonials = getLocalizedTestimonials(lang);

  return (
    <section className="bg-ink text-[#FFFBF0] border-t-4 border-ink py-24 px-6 relative overflow-hidden">
      {/* Dynamic graphic stamps in background */}
      <div className="absolute top-1/2 left-10 w-44 h-44 rounded-full border-2 border-dashed border-white/5 -z-0 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-white bg-teal px-4 py-1.5 rounded-full uppercase tracking-widest font-black shadow-[3px_3px_0px_#1D1D1D] border-2 border-white inline-block">
            {t.testimonials.badge}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-[#FFFBF0] mt-6">
            {t.testimonials.title}
          </h2>
          <p className="text-sm md:text-base text-[#FFFBF0]/80 max-w-md mx-auto mt-4 leading-relaxed font-semibold">
            {t.testimonials.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test) => (
            <div 
              key={test.id} 
              className="bg-white text-ink border-2 border-ink p-6 md:p-8 rounded-[2rem] flex flex-col justify-between shadow-[6px_6px_0px_#FF6B35] transition-all hover:translate-y-[-2px]"
            >
              <div>
                {/* Five star indicator */}
                <div className="flex gap-1 mb-5">
                  {[...Array(test.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#FFD166] text-ink" />
                  ))}
                </div>

                <p className="font-display font-black text-sm md:text-base text-ink leading-relaxed mb-6">
                  "{test.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 border-t-2 border-ink/10 pt-5 mt-auto">
                <div className="w-10 h-10 rounded-full bg-[#FF6B35] text-white border-2 border-ink flex items-center justify-center font-display font-black text-sm shadow-[2px_2px_0px_#1D1D1D]">
                  {test.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-display font-black text-xs text-ink uppercase tracking-tight">
                    {test.author}
                  </h4>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-[#00A896] mt-0.5 font-bold">
                    {test.role}, {test.business}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2.5 bg-[#FFD166] text-ink px-5 py-2.5 rounded-full border-2 border-ink shadow-[4px_4px_0px_#1D1D1D]">
            <span className="w-2.5 h-2.5 rounded-full bg-stamp animate-pulse border border-ink"></span>
            <p className="font-mono text-[10px] uppercase text-ink tracking-widest font-black">
              {t.testimonials.successBanner}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
