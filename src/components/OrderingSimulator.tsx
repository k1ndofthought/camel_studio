import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Check, Send, Sparkles, MessageSquare } from 'lucide-react';
import { Language, TranslationSchema } from '../translations';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  emoji: string;
  category: string;
}

const getLocalizedMenu = (lang: Language): MenuItem[] => [
  { 
    id: 'baklava', 
    name: lang === 'am' ? 'የዛፍራን ባክላቫ' : lang === 'tr' ? 'Safranbolu Baklavası' : 'Saffron bistro Baklava', 
    price: 8.50, 
    emoji: '🥮', 
    category: 'bakery' 
  },
  { 
    id: 'croissant', 
    name: lang === 'am' ? 'የማር ክሮይሰንት' : lang === 'tr' ? 'Ballı Kruvasan' : 'Honey Drip Croissant', 
    price: 4.50, 
    emoji: '🥐', 
    category: 'bakery' 
  },
  { 
    id: 'latte', 
    name: lang === 'am' ? 'የኮረሪማ ላቴ' : lang === 'tr' ? 'Kakuleli Latte' : 'Cardamom Latte', 
    price: 5.00, 
    emoji: '☕', 
    category: 'coffee' 
  },
  { 
    id: 'cheesecake', 
    name: lang === 'am' ? 'ኢስታንቡል ቺዝኬክ' : lang === 'tr' ? 'İstanbul Cheesecake' : 'Istanbul Cheesecake', 
    price: 6.50, 
    emoji: '🍰', 
    category: 'bakery' 
  },
];

interface OrderingSimulatorProps {
  t: TranslationSchema;
  lang: Language;
}

export default function OrderingSimulator({ t, lang }: OrderingSimulatorProps) {
  const menu = getLocalizedMenu(lang);

  const [quantities, setQuantities] = useState<Record<string, number>>({
    baklava: 1,
    croissant: 2,
    latte: 0,
    cheesecake: 0,
  });

  const [customerName, setCustomerName] = useState(lang === 'am' ? 'ሳራ ጄንኪንስ' : lang === 'tr' ? 'Ahmet Yılmaz' : 'Sarah Jenkins');
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup');
  const [extraNote, setExtraNote] = useState(lang === 'am' ? 'እባክዎን ባክላቫውን በሳህን ያድርጉት!' : lang === 'tr' ? 'Lütfen baklavayı dilimleyin!' : 'Please warm up the croissant!');
  const [simulated, setSimulated] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta)
    }));
  };

  const selectedItems = menu.filter(item => quantities[item.id] > 0);
  const subtotal = selectedItems.reduce((acc, item) => acc + (item.price * quantities[item.id]), 0);
  const deliveryFee = deliveryType === 'delivery' ? 3.50 : 0;
  const total = subtotal + deliveryFee;

  // Generate the formatted markdown slip that represents what would land on the vendor's phone
  const generateSlip = () => {
    const itemLines = selectedItems.map(item => {
      const qty = quantities[item.id];
      return `• ${qty}x ${item.name} ($${item.price.toFixed(2)}/ea)`;
    }).join('\n');

    const labelName = lang === 'am' ? 'ስም' : lang === 'tr' ? 'İsim' : 'Name';
    const labelType = lang === 'am' ? 'አይነት' : lang === 'tr' ? 'Tür' : 'Type';
    const labelTime = lang === 'am' ? 'ሰዓት' : lang === 'tr' ? 'Saat' : 'Time';
    const labelItems = lang === 'am' ? 'ዕቃዎች' : lang === 'tr' ? 'Ürünler' : 'Items';
    const labelSub = lang === 'am' ? 'ድምር' : lang === 'tr' ? 'Ara Toplam' : 'Subtotal';
    const labelDeliv = lang === 'am' ? 'ማድረሻ' : lang === 'tr' ? 'Kurye' : 'Delivery';
    const labelTotal = lang === 'am' ? 'ጠቅላላ' : lang === 'tr' ? 'Toplam' : 'Total';
    const labelNote = lang === 'am' ? 'ማስታወሻ' : lang === 'tr' ? 'Müşteri Notu' : 'Customer Note';

    return `📋 *NEW ORDER — CAMEL STUDIO DEMO*
----------------------------------
👤 *${labelName}:* ${customerName || 'Anonymous'}
🚚 *${labelType}:* ${deliveryType === 'pickup' ? (lang === 'am' ? 'በራስ መውሰድ (Pickup)' : lang === 'tr' ? 'Kendim Alacağım' : 'Shop Pickup') : (lang === 'am' ? 'በፈጣን ማድረስ (Delivery)' : lang === 'tr' ? 'Kurye Teslimat' : 'Express Delivery')}
⏱️ *${labelTime}:* ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
----------------------------------
🛒 *${labelItems}:*
${itemLines || 'No items selected'}
----------------------------------
💰 *${labelSub}:* $${subtotal.toFixed(2)}
${deliveryFee > 0 ? `📦 *${labelDeliv}:* $${deliveryFee.toFixed(2)}\n` : ''}💰 *${labelTotal}:* $${total.toFixed(2)}
----------------------------------
💬 *${labelNote}:* "${extraNote || 'None'}"

🚀 *Built with CamelStudio.co*`;
  };

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setSimulated(true);
    setTimeout(() => setSimulated(false), 4000);
  };

  const handleRealWhatsAppTest = () => {
    const text = encodeURIComponent(generateSlip());
    window.open(`https://wa.me/905510919852?text=${text}`, '_blank');
  };

  return (
    <section id="simulator" className="py-24 px-6 border-t-4 border-ink bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-white bg-[#00A896] px-4 py-1.5 rounded-full uppercase tracking-widest font-black shadow-[3px_3px_0px_#1D1D1D] border-2 border-ink inline-block">
            {t.simulator.badge}
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-ink mt-6">
            {t.simulator.title}
          </h2>
          <p className="text-sm md:text-base text-ink/75 max-w-xl mx-auto mt-4 leading-relaxed font-semibold">
            {t.simulator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Menu & Details Customizer */}
          <div className="lg:col-span-7 bg-[#FFFBF0] border-2 border-ink p-6 md:p-8 rounded-[2rem] flex flex-col justify-between shadow-[8px_8px_0px_#1D1D1D]">
            <div>
              <div className="flex items-center justify-between mb-8 border-b-2 border-ink/10 pb-4">
                <span className="font-display font-black text-base text-ink uppercase tracking-tight flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-stamp stroke-[2.5]" />
                  <span>{t.simulator.sectionTitle}</span>
                </span>
                <span className="font-mono text-[9px] text-[#00A896] bg-[#00A896]/10 border border-[#00A896]/30 px-2.5 py-1 rounded-md uppercase font-black">
                  {t.simulator.sandboxMenu}
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-4 mb-8">
                {menu.map(item => (
                  <div 
                    key={item.id} 
                    className="flex items-center justify-between p-4 rounded-2xl bg-white transition-all border-2 border-ink shadow-[3px_3px_0px_rgba(29,29,29,0.08)] hover:shadow-[3px_3px_0px_#FFD166]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-3xl" role="img" aria-label={item.name}>
                        {item.emoji}
                      </span>
                      <div>
                        <h4 className="font-display font-black text-sm text-ink uppercase tracking-tight">{item.name}</h4>
                        <p className="text-xs text-ink/60 font-bold">${item.price.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-[#FFFBF0] px-3 py-1.5 rounded-xl border-2 border-ink shadow-[2px_2px_0px_#1D1D1D]">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-5 h-5 flex items-center justify-center font-black text-sm text-ink hover:text-stamp transition-colors focus:outline-none cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-mono font-black text-xs w-4 text-center">
                        {quantities[item.id]}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-5 h-5 flex items-center justify-center font-black text-sm text-ink hover:text-stamp transition-colors focus:outline-none cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Form details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block font-display font-black text-xs text-ink/70 uppercase mb-2 tracking-wider">
                    {t.simulator.fullName}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-white border-2 border-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stamp font-semibold shadow-[3px_3px_0px_#1D1D1D]"
                    placeholder={t.simulator.customerPlaceholder}
                  />
                </div>
                <div>
                  <label className="block font-display font-black text-xs text-ink/70 uppercase mb-2 tracking-wider">
                    {t.simulator.fulfillment}
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryType('pickup')}
                      className={`py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border-2 border-ink cursor-pointer ${
                        deliveryType === 'pickup'
                          ? 'bg-stamp text-white shadow-[2px_2px_0px_#1D1D1D]'
                          : 'bg-white text-ink/80 hover:bg-peach/30'
                      }`}
                    >
                      {t.simulator.pickup}
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType('delivery')}
                      className={`py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all border-2 border-ink cursor-pointer ${
                        deliveryType === 'delivery'
                          ? 'bg-stamp text-white shadow-[2px_2px_0px_#1D1D1D]'
                          : 'bg-white text-ink/80 hover:bg-peach/30'
                      }`}
                    >
                      {t.simulator.delivery}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <label className="block font-display font-black text-xs text-ink/70 uppercase mb-2 tracking-wider">
                  {t.simulator.kitchenNotes}
                </label>
                <input
                  type="text"
                  value={extraNote}
                  onChange={(e) => setExtraNote(e.target.value)}
                  className="w-full bg-white border-2 border-ink rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stamp font-semibold shadow-[3px_3px_0px_#1D1D1D]"
                  placeholder={t.simulator.notesPlaceholder}
                />
              </div>
            </div>

            {/* Triggers */}
            <div className="flex flex-col sm:flex-row gap-4 border-t-2 border-ink/10 pt-6">
              <button
                onClick={handleSimulate}
                disabled={selectedItems.length === 0}
                className="flex-1 bg-stamp text-white py-4 rounded-xl text-xs font-display font-black uppercase tracking-widest hover:-translate-y-0.5 active:translate-y-0 border-2 border-ink shadow-[4px_4px_0px_#1D1D1D] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 stroke-[3]" />
                <span>{t.simulator.simulateOrder}</span>
              </button>
              <button
                onClick={handleRealWhatsAppTest}
                disabled={selectedItems.length === 0}
                className="bg-teal text-white py-4 px-6 rounded-xl text-xs font-display font-black uppercase tracking-widest hover:-translate-y-0.5 active:translate-y-0 border-2 border-ink shadow-[4px_4px_0px_#1D1D1D] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer"
                title="Test with actual WhatsApp"
              >
                <MessageSquare className="w-4 h-4 stroke-[3]" />
                <span>{t.simulator.whatsappTest}</span>
              </button>
            </div>
          </div>

          {/* Realtime Smartphone Mockup Screen */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-[320px] aspect-[9/18.5] bg-ink rounded-[40px] p-3 shadow-[8px_8px_0px_#00A896] border-[6px] border-ink relative flex flex-col justify-between overflow-hidden">
              {/* Speaker pill notch */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-ink rounded-full z-20 flex items-center justify-center">
                <div className="w-10 h-1 bg-neutral-800 rounded-full"></div>
              </div>

              {/* Inner phone body */}
              <div className="w-full h-full bg-[#F5F1E6] rounded-[32px] overflow-hidden flex flex-col relative pt-6 text-ink">
                {/* Chat Header */}
                <div className="bg-stamp text-white p-3 pt-4 flex items-center gap-2 border-b-2 border-ink shadow-sm">
                  <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm">
                    🐫
                  </span>
                  <div className="leading-none text-left">
                    <h5 className="font-display font-black text-[10px] uppercase tracking-tight text-white">
                      Camel & Co. Bakery Desk
                    </h5>
                    <span className="font-mono text-[8px] opacity-75 font-semibold">
                      ● Active Order Line
                    </span>
                  </div>
                </div>

                {/* Chat bubbles area */}
                <div className="flex-1 p-3 overflow-y-auto flex flex-col justify-end gap-3 font-mono text-[9px] leading-relaxed">
                  {/* System greeting bubble */}
                  <div className="bg-white border-2 border-ink p-2.5 rounded-2xl rounded-tl-sm self-start max-w-[85%] text-[9px] shadow-[2px_2px_0px_#1D1D1D]">
                    <p className="font-bold text-stamp mb-0.5">{t.simulator.assistHeader}</p>
                    <p className="text-ink/80">
                      {t.simulator.assistGreet}
                    </p>
                  </div>

                  {/* Customer slip generated in real time */}
                  <AnimatePresence mode="wait">
                    {selectedItems.length > 0 ? (
                      <motion.div
                        key="active-slip"
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                        className="bg-white border-2 border-ink p-3 rounded-2xl rounded-tr-sm self-end max-w-[90%] shadow-[2px_2px_0px_#1D1D1D] whitespace-pre-wrap text-left relative"
                      >
                        {generateSlip().replace('📋 *NEW ORDER — CAMEL STUDIO DEMO*\n----------------------------------', '📋 *ORDER SLIP PREVIEW*')}
                        
                        <div className="absolute -top-1.5 -right-1.5 bg-[#FF6B35] text-white text-[8px] font-sans px-1.5 py-0.5 rounded-full font-black border border-ink animate-pulse flex items-center gap-0.5">
                          <Sparkles className="w-2 h-2" />
                          <span>{t.simulator.previewBadge}</span>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="h-28 flex items-center justify-center text-ink/40 text-center px-4 font-sans italic text-[10px]">
                        Select at least 1 menu item to build your phone-order slip...
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Success alert overlay */}
                <AnimatePresence>
                  {simulated && (
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -50 }}
                      className="absolute inset-0 bg-ink/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white z-30"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#00A896] flex items-center justify-center mb-4 text-white shadow-md border-2 border-white">
                        <Check className="w-6 h-6 stroke-[3]" />
                      </div>
                      <h4 className="font-display font-black text-base tracking-tight uppercase text-white">
                        {t.simulator.sentStatus}
                      </h4>
                      <p className="text-xs text-white/85 mt-2 leading-relaxed max-w-[200px] font-semibold">
                        {t.simulator.dispatchedDesc}
                      </p>
                      <div className="mt-4 font-mono text-[8px] text-white bg-white/10 px-3 py-1 rounded-full font-bold">
                        {t.simulator.latency}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom interactive bar */}
                <div className="bg-white p-2.5 flex items-center gap-2 border-t-2 border-ink">
                  <div className="flex-1 bg-[#F5F1E6] rounded-full h-7 px-3 flex items-center text-[10px] text-ink/50 font-bold italic">
                    {t.simulator.clickToOrderPlaceholder}
                  </div>
                  <button 
                    onClick={handleSimulate}
                    disabled={selectedItems.length === 0}
                    className="w-7 h-7 rounded-full bg-stamp text-white flex items-center justify-center hover:bg-stamp-hover transition-colors focus:outline-none disabled:opacity-30 disabled:hover:bg-stamp border border-ink cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
            <p className="text-[10px] font-mono text-ink/40 mt-3 uppercase tracking-wider font-black">
              Real-time checkout generation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
