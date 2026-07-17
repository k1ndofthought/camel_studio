export type Language = 'en' | 'am' | 'tr';

export interface TranslationSchema {
  nav: {
    services: string;
    portfolio: string;
    liveDemo: string;
    letsLaunch: string;
    talkToStudio: string;
  };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    talkToUs: string;
    exploreWork: string;
    zeroFees: string;
    zeroFeesDesc: string;
    superFast: string;
    superFastDesc: string;
    zeroCode: string;
    zeroCodeDesc: string;
    socialFlow: string;
    socialFlowDesc: string;
  };
  story: {
    badge: string;
    heading: string;
    paragraphs: string[];
    ceoTitle: string;
    ceoName: string;
    ceoBio: string;
    ceoAction: string;
    instLink: string;
    lnkLink: string;
    gitLink: string;
  };
  simulator: {
    badge: string;
    title: string;
    subtitle: string;
    sectionTitle: string;
    sandboxMenu: string;
    fullName: string;
    fulfillment: string;
    pickup: string;
    delivery: string;
    kitchenNotes: string;
    simulateOrder: string;
    whatsappTest: string;
    sentStatus: string;
    dispatchedDesc: string;
    latency: string;
    clickToOrderPlaceholder: string;
    customerPlaceholder: string;
    notesPlaceholder: string;
    assistHeader: string;
    assistGreet: string;
    previewBadge: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    requestBtn: string;
    customSetupTitle: string;
    customSetupDesc: string;
    consultDesk: string;
  };
  portfolio: {
    badge: string;
    title: string;
    subtitle: string;
    all: string;
    ordering: string;
    social: string;
    apps: string;
    outcome: string;
    inspect: string;
    techOrchestration: string;
    similarIntegration: string;
    whatsappChat: string;
    payloadTitle: string;
    payloadBadge: string;
    caseInspectionDesk: string;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    successBanner: string;
  };
  proposal: {
    badge: string;
    title: string;
    subtitle: string;
    preselectedAlert: string;
    reset: string;
    capabilitiesHeader: string;
    timelineHeader: string;
    brandNameLabel: string;
    nicheLabel: string;
    dispatchBtn: string;
    inquiryTitle: string;
    copyBtn: string;
    copiedBtn: string;
    responseLabel: string;
    timelineExpress: string;
    timelineClassic: string;
    timelineCustom: string;
    timelineExpressSub: string;
    timelineClassicSub: string;
    timelineCustomSub: string;
  };
  footer: {
    brandDesc: string;
    exploreTitle: string;
    ourCapabilities: string;
    interactiveDemo: string;
    successCases: string;
    customProposal: string;
    ourVisionTitle: string;
    visionList: string[];
    handcrafted: string;
    status: string;
    rights: string;
    builtFor: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      services: "Services",
      portfolio: "Portfolio",
      liveDemo: "Live Demo",
      letsLaunch: "Let's Launch",
      talkToStudio: "Talk to the Studio"
    },
    hero: {
      badge: "The Blueprint for Growth",
      title: "WE BUILD. WE GROW. ",
      titleAccent: "YOU SCALE.",
      subtitle: "High-converting ordering websites, social media management, and blazingly fast cloud applications. No marketplace cuts, no middlemen.",
      talkToUs: "Let's Talk — Talk to Us",
      exploreWork: "Explore Work Hub",
      zeroFees: "Zero Fees",
      zeroFeesDesc: "Keep 100% of your checkout sales.",
      superFast: "Super Fast",
      superFastDesc: "Under 0.5s load times globally.",
      zeroCode: "Zero Code",
      zeroCodeDesc: "Text us your changes. We update.",
      socialFlow: "Social Flow",
      socialFlowDesc: "Funnels that capture and close."
    },
    story: {
      badge: "What Every Business Needs",
      heading: "The Camel in the Desert Story",
      paragraphs: [
        "Just like a resilient camel carries vital water and cargo through the scorching, dry sands of the Sahara desert, Camel Studio acts as your business's ultimate lifeline in the digital desert of tech and social media.",
        "We supply the absolute basic, vital needs of modern business — handcrafting ultra-fast ordering sites, managing eye-catching social channels, and creating zero-friction checkout systems. No complicated dashboards, no greedy commission cuts.",
        "We take care of all the tech, codes, and creative curations so your business never goes thirsty. You focus on serving customers and generating maximum returns."
      ],
      ceoTitle: "Founder & CEO",
      ceoName: "Salih Yasin",
      ceoBio: "We build digital streams for local merchants who are tired of complicated tech jargon. Direct, beautiful, and highly profitable.",
      ceoAction: "Let's Connect Directly",
      instLink: "Instagram Desk",
      lnkLink: "LinkedIn Profile",
      gitLink: "GitHub Archive"
    },
    simulator: {
      badge: "Product Interactive Demo",
      title: "Direct-to-Phone Magic",
      subtitle: "Most ordering apps take 15%–30% of your sales. Our templates bypass all middlemen. Try customizing an order below and watch how it formats into a perfect WhatsApp text.",
      sectionTitle: "1. Configure Your Order",
      sandboxMenu: "Sandbox Menu",
      fullName: "Your Full Name",
      fulfillment: "Fulfillment Method",
      pickup: "Pickup",
      delivery: "Delivery",
      kitchenNotes: "Extra Kitchen Notes",
      simulateOrder: "Simulate Order",
      whatsappTest: "WhatsApp test",
      sentStatus: "Order Dispatched!",
      dispatchedDesc: "The structured text has been formatted and pushed to the seller's terminal instantly!",
      latency: "latency: 0.08s | charge: $0.00",
      clickToOrderPlaceholder: "Tap click-to-order...",
      customerPlaceholder: "E.g. Sarah Jenkins",
      notesPlaceholder: "E.g. Extra hot, sliced, allergy details",
      assistHeader: "🐫 Desk Assistant",
      assistGreet: "Hi there! Tap the menu items to build your preorder slip. It generates instantly below.",
      previewBadge: "Generated"
    },
    services: {
      badge: "Core Agency Capabilities",
      title: "How We Help You Grow",
      subtitle: "We provide cohesive craftsmanship across development, social organic growth, and technical pipeline integrations.",
      requestBtn: "Request Integration",
      customSetupTitle: "Need a custom technical setup?",
      customSetupDesc: "We handle API orchestrations, custom CRM syncing, e-commerce migrations, and advanced automation scripts tailored for your unique pipeline.",
      consultDesk: "Consult our Studio desk"
    },
    portfolio: {
      badge: "Live Blueprints & Success Stories",
      title: "Our Interactive Archive",
      subtitle: "Explore real solutions deployed for local owners. Click any project card to review the structural blueprints, core metrics, and live chat templates.",
      all: "All Blueprints",
      ordering: "Ordering Templates",
      social: "Social Curations",
      apps: "Cloud Apps",
      outcome: "Outcome:",
      inspect: "Inspect Blueprint & Metrics",
      techOrchestration: "Technical Orchestrations",
      similarIntegration: "Request Setup",
      whatsappChat: "WhatsApp Chat",
      payloadTitle: "Actual Text Payload Transmitted",
      payloadBadge: "Zero-Fee Slip",
      caseInspectionDesk: "Case Inspection Desk"
    },
    testimonials: {
      badge: "Local Business Voices",
      title: "Loved by customers",
      subtitle: "Local brands thrive when they keep their own margins. Here is how we helped founders regain control over checkout pipelines.",
      successBanner: "Ready to be our next success case?"
    },
    proposal: {
      badge: "Project Proposal Configurator",
      title: "Outline Your Project",
      subtitle: "Configure your custom combination, define your timeline, and trigger a structured desk draft instantly.",
      preselectedAlert: "Referencing template style:",
      reset: "Reset",
      capabilitiesHeader: "1. Requested Capabilities",
      timelineHeader: "2. Target Deployment Velocity",
      brandNameLabel: "Business / Brand Name",
      nicheLabel: "Niche / Product Type",
      dispatchBtn: "Dispatch to WhatsApp Studio",
      inquiryTitle: "Inquiry Draft Slip",
      copyBtn: "Copy Proposal Draft",
      copiedBtn: "Copied Blueprint!",
      responseLabel: "Desk response: <1h",
      timelineExpress: "Express",
      timelineClassic: "Classic",
      timelineCustom: "Custom",
      timelineExpressSub: "1-2 weeks",
      timelineClassicSub: "3-4 weeks",
      timelineCustomSub: "Custom scale"
    },
    footer: {
      brandDesc: "We design and develop high-speed ordering slips, direct-to-phone web applications, and complete visual organic social calendars for modern local brands. No marketplace cuts, pure digital craftsmanship.",
      exploreTitle: "Explore Studio",
      ourCapabilities: "Our Capabilities",
      interactiveDemo: "Interactive Demo",
      successCases: "Success Cases",
      customProposal: "Custom Proposal",
      ourVisionTitle: "Our Vision",
      visionList: ["0% Commission Cuts", "Blazing-Fast Code", "Organic Growth", "Humble Pricing"],
      handcrafted: "Handcrafted in Habesha",
      status: "EST. 2024 ● VERIFIED STATUS",
      rights: "Camel Studio. All rights reserved.",
      builtFor: "Built commission-free to empower independent merchants."
    }
  },
  am: {
    nav: {
      services: "አገልግሎቶች",
      portfolio: "ሥራዎቻችን",
      liveDemo: "ቀጥታ ሙከራ",
      letsLaunch: "እንጀምር",
      talkToStudio: "ከስቱዲዮው ጋር ይነጋገሩ"
    },
    hero: {
      badge: "የንግድ ዕድገት መመሪያ",
      title: "እኛ እንገነባለን። እናሳድጋለን። ",
      titleAccent: "እርስዎ ያስፋፉ።",
      subtitle: "ከፍተኛ ሽያጭ የሚያስገኙ የማዘዣ ድረ-ገጾች፣ የማህበራዊ ሚዲያ አስተዳደር እና እጅግ ፈጣን የክላውድ መተግበሪያዎች። ያለ ምንም ኮሚሽን፣ መካከለኛ አላፊዎች የሉም።",
      talkToUs: "እንነጋገር — ያነጋግሩን",
      exploreWork: "የስራ ማእከላችንን ያስሱ",
      zeroFees: "ዜሮ ኮሚሽን (ነፃ)",
      zeroFeesDesc: "የሽያጭዎን 100% ሙሉ በሙሉ ያስቀሩ።",
      superFast: "እጅግ በጣም ፈጣን",
      superFastDesc: "በአለም አቀፍ ደረጃ ከ0.5 ሰከንድ በታች መጫኛ ጊዜ።",
      zeroCode: "ዜሮ ኮድ አጻጻፍ",
      zeroCodeDesc: "ለውጦችን በጽሑፍ ይላኩልን፣ እኛ እናስተካክላለን።",
      socialFlow: "የማህበራዊ ሚዲያ ፍሰት",
      socialFlowDesc: "ደንበኞችን የሚስቡ እና የሚዘጉ መንገዶች።"
    },
    story: {
      badge: "እያንዳንዱ ንግድ የሚያስፈልገው ነገር",
      heading: "የሳሃራ ግመል ታሪክ",
      paragraphs: [
        "ጽኑ ግመል በቃጠሎው የሰሃራ በረሃ ውስጥ ውሃና ጭነትን በታማኝነትና በጽናት ተሸክሞ እንደሚጓዝ ሁሉ፣ ካሜል ስቱዲዮ (Camel Studio) በቴክኖሎጂ እና በማህበራዊ ሚዲያ ዲጂታል በረሃ ውስጥ ለድርጅትዎ ዋነኛው የህይወት መስመር ነው።",
        "እኛ ለዘመናዊ ንግድ ፍጹም መሰረታዊ እና አንገብጋቢ የሆኑትን ፍላጎቶች እናቀርባለን — እጅግ ፈጣን የሆኑ ማዘዣ ድረ-ገጾችን እንገነባለን፣ ማራኪ ማህበራዊ ሚዲያዎችን እናስተዳድራለን እንዲሁም ያለምንም ኮሚሽን ክፍያ ቀጥታ የደንበኛ ማዘዣ ስርዓት እንፈጥራለን።",
        "ውስብስብ የቴክኖሎጂ አጻጻፍ እና ዲዛይን እኛ እንጨርሳለን፣ ስለዚህ ንግድዎ በረሃብ አይጠማም። እርስዎ በደንበኞችዎ እና ትርፍዎን በማሳደግ ላይ ብቻ ትኩረት ያድርጉ።"
      ],
      ceoTitle: "መስራች እና ዋና ስራ አስፈፃሚ",
      ceoName: "ሳሊህ ያሲን (Salih Yasin)",
      ceoBio: "ውስብስብ የቴክኖሎጂ ቃላት ለሰለቻቸው የአከባቢ ነጋዴዎች ቀጥተኛ፣ ውብ እና ከፍተኛ ትርፋማ የሆኑ ዲጂታል መንገዶችን እንገነባለን።",
      ceoAction: "በቀጥታ ይገናኙኝ",
      instLink: "ኢንስታግራም (Instagram)",
      lnkLink: "ሊንክድኢን (LinkedIn)",
      gitLink: "ጊትሃብ (GitHub)"
    },
    simulator: {
      badge: "በይነተገናኝ ምርት ማሳያ",
      title: "ቀጥታ ወደ ስልክ የመላክ አስማት",
      subtitle: "አብዛኛዎቹ የማዘዣ መተግበሪያዎች ከሽያጭዎ 15%-30% ይወስዳሉ። የእኛ ድረ-ገጾች ሁሉንም መካከለኛዎች ያስወግዳሉ። ከታች ያለውን ትዕዛዝ በማስተካከል እንዴት ፍጹም የዋትስአፕ (WhatsApp) ጽሑፍ እንደሚሆን ይመልከቱ።",
      sectionTitle: "1. ትዕዛዝዎን ያዋቅሩ",
      sandboxMenu: "የሙከራ ምናሌ",
      fullName: "ሙሉ ስምዎ",
      fulfillment: "የማረከቢያ መንገድ",
      pickup: "በራስ መውሰድ (Pickup)",
      delivery: "በፈጣን ማድረስ (Delivery)",
      kitchenNotes: "ተጨማሪ ማስታወሻ",
      simulateOrder: "ትዕዛዙን ሞክር",
      whatsappTest: "በዋትስአፕ ሞክር",
      sentStatus: "ትዕዛዙ ተልኳል!",
      dispatchedDesc: "የተዋቀረው ጽሑፍ ተዘጋጅቶ ወዲያውኑ ወደ ሻጩ ስልክ ተልኳል!",
      latency: "መዘግየት: 0.08 ሰከንድ | ክፍያ: $0.00",
      clickToOrderPlaceholder: "ማዘዣውን ይጫኑ...",
      customerPlaceholder: "ምሳሌ: ሳራ ጄንኪንስ",
      notesPlaceholder: "ምሳሌ: ቅመም የበዛበት፣ ያለ ሽንኩርት",
      assistHeader: "🐫 የረዳት ጠረጴዛ",
      assistGreet: "ሰላም! የቅድመ-ትዕዛዝ ወረቀትዎን ለማዘጋጀት ከላይ ያሉትን ምግቦች ይጫኑ። ወዲያውኑ ከታች ይፈጠራል።",
      previewBadge: "የተዘጋጀ"
    },
    services: {
      badge: "የስቱዲዮው ዋና ችሎታዎች",
      title: "እንዴት እንረዳዎታለን?",
      subtitle: "በልማት፣ በማህበራዊ ሚዲያ ዕድገት እና በቴክኖሎጂ ትስስሮች ላይ የተሟላ ጥበብ እናቀርባለን።",
      requestBtn: "ውቅር ጠይቅ",
      customSetupTitle: "ልዩ የቴክኖሎጂ ውቅር ይፈልጋሉ?",
      customSetupDesc: "የኤፒአይ (API) ትስስር፣ የCRM ስርዓት ማመሳሰል፣ የኢ-ኮሜርስ ሽግግሮች እና የላቁ አውቶሜሽን ስክሪፕቶችን እንሰራለን።",
      consultDesk: "የስቱዲዮ ጠረጴዛችንን ያማክሩ"
    },
    portfolio: {
      badge: "እውነተኛ ስራዎች እና ውጤቶች",
      title: "የስራዎቻችን ማህደር",
      subtitle: "ለአከባቢ ነጋዴዎች የሰራናቸውን እውነተኛ ስራዎች ያስሱ። የስራ ዲዛይኑን፣ ዋና መለኪያዎችን እና የጽሑፍ ቅጂዎችን ለመገምገም ካርዶቹን ይጫኑ።",
      all: "ሁሉም ስራዎች",
      ordering: "የማዘዣ ድረ-ገጾች",
      social: "ማህበራዊ ሚዲያ",
      apps: "ክላውድ መተግበሪያዎች",
      outcome: "ውጤት:",
      inspect: "ንድፉን እና መለኪያዎችን መርምር",
      techOrchestration: "ቴክኒካዊ ዝርዝሮች",
      similarIntegration: "ውቅር ጠይቅ",
      whatsappChat: "በዋትስአፕ አውራ",
      payloadTitle: "የተላከው እውነተኛ የጽሑፍ መልዕክት",
      payloadBadge: "ዜሮ-ኮሚሽን ወረቀት",
      caseInspectionDesk: "የስራ መርማሪ ጠረጴዛ"
    },
    testimonials: {
      badge: "የአከባቢ ነጋዴዎች ምስክርነት",
      title: "በደንበኞች የተወደደ",
      subtitle: "የአከባቢ ብራንዶች የራሳቸውን ትርፍ ሙሉ በሙሉ ሲይዙ ያድጋሉ። ነጋዴዎች የሽያጭ ስርዓታቸውን እንዲቆጣጠሩ እንዴት እንደረዳናቸው ይመልከቱ።",
      successBanner: "ቀጣዩ የኛ ስኬታማ ታሪክ ለመሆን ዝግጁ ነዎት?"
    },
    proposal: {
      badge: "የፕሮጀክት እቅድ ማዋቀሪያ",
      title: "የፕሮጀክትዎን እቅድ ያውጡ",
      subtitle: "የሚፈልጉትን አገልግሎት ይምረጡ፣ ጊዜዎን ይወስኑ እና ወዲያውኑ የተዋቀረ የስራ እቅድ ረቂቅ ያዘጋጁ።",
      preselectedAlert: "የተመረጠው የስራ አይነት:",
      reset: "አንሳ",
      capabilitiesHeader: "1. የሚፈለጉ አገልግሎቶች",
      timelineHeader: "2. የተፈለገው የቆይታ ጊዜ",
      brandNameLabel: "የንግድ / የድርጅት ስም",
      nicheLabel: "የንግድ ዘርፍ / አይነት",
      dispatchBtn: "ረቂቁን ወደ ዋትስአፕ ስቱዲዮ ላክ",
      inquiryTitle: "የጥያቄ ረቂቅ ወረቀት",
      copyBtn: "የእቅድ ረቂቁን ገልብጥ",
      copiedBtn: "ተገልብጧል!",
      responseLabel: "የምላሽ ጊዜ: <1 ሰዓት",
      timelineExpress: "ፈጣን (Express)",
      timelineClassic: "መደበኛ (Classic)",
      timelineCustom: "ልዩ (Custom)",
      timelineExpressSub: "1-2 ሳምንታት",
      timelineClassicSub: "3-4 ሳምንታት",
      timelineCustomSub: "እንደ ምርጫዎ"
    },
    footer: {
      brandDesc: "እጅግ ፈጣን የማዘዣ ድረ-ገጾችን እንገነባለን፣ ማራኪ ማህበራዊ ሚዲያዎችን እናስተዳድራለን እንዲሁም ያለምንም ኮሚሽን ክፍያ ቀጥታ የደንበኛ ማዘዣ ስርዓት እንፈጥራለን። ያለ ምንም ኮሚሽን፣ ንጹህ ዲጂታል ጥበብ።",
      exploreTitle: "ስቱዲዮውን ያስሱ",
      ourCapabilities: "አገልግሎቶቻችን",
      interactiveDemo: "ቀጥታ ሙከራ",
      successCases: "የተሳኩ ስራዎች",
      customProposal: "የፕሮጀክት እቅድ",
      ourVisionTitle: "ራዕያችን",
      visionList: ["0% ኮሚሽን ክፍያ", "ፈጣን ኮድ አጻጻፍ", "ኦርጋኒክ ዕድገት", "ትክክለኛ ዋጋ"],
      handcrafted: "በሐበሻ የተሰራ (Handcrafted in Habesha)",
      status: "የተመሰረተው 2024 ● የተረጋገጠ ሁኔታ",
      rights: "ካሜል ስቱዲዮ (Camel Studio)። መብቱ የተጠበቀ ነው።",
      builtFor: "ገለልተኛ ነጋዴዎችን ለማብቃት ያለ ኮሚሽን ክፍያ የተሰራ።"
    }
  },
  tr: {
    nav: {
      services: "Hizmetler",
      portfolio: "Portfolyo",
      liveDemo: "Canlı Demo",
      letsLaunch: "Başlayalım",
      talkToStudio: "Stüdyo ile Konuş"
    },
    hero: {
      badge: "Büyümenin Yol Haritası",
      title: "BİZ İNŞA EDERİZ. BÜYÜTÜRÜZ. ",
      titleAccent: "SİZ ÖLÇEKLENDİRİRSİNİZ.",
      subtitle: "Yüksek dönüşüm oranlı sipariş siteleri, sosyal medya yönetimi ve ışık hızında bulut uygulamaları. Komisyon yok, aracı yok.",
      talkToUs: "Konuşalım — Bize Ulaşın",
      exploreWork: "Çalışma Merkezini Keşfet",
      zeroFees: "Sıfır Komisyon",
      zeroFeesDesc: "Satışlarınızın %100'ünü kendinizde tutun.",
      superFast: "Süper Hızlı",
      superFastDesc: "Dünya genelinde 0.5 saniyenin altında yüklenme.",
      zeroCode: "Sıfır Kod",
      zeroCodeDesc: "Değişiklikleri bize yazın, biz güncelleyelim.",
      socialFlow: "Sosyal Akış",
      socialFlowDesc: "Müşterileri yakalayan ve bağlayan tüneller."
    },
    story: {
      badge: "Her İşletmenin İhtiyacı Olan Şey",
      heading: "Sahra'daki Deve Hikayesi",
      paragraphs: [
        "Dayanıklı bir devenin Sahra çölünün kavurucu ve kurak kumlarında hayati suyu ve yükleri taşıması gibi, Camel Studio da teknoloji ve sosyal medyanın dijital çölünde işletmenizin cankurtaran halatıdır.",
        "Modern işletmenin mutlak temel ve hayati ihtiyaçlarını karşılıyoruz — ultra hızlı sipariş siteleri tasarlıyor, dikkat çekici sosyal kanalları yönetiyor ve sıfır komisyonlu doğrudan sipariş sistemleri oluşturuyoruz.",
        "Tüm teknik kodları, tasarımları ve içerikleri biz hallediyoruz, böylece işletmeniz asla susuz kalmıyor. Siz sadece müşterilerinize odaklanın ve kazancınızı artırın."
      ],
      ceoTitle: "Kurucu ve CEO",
      ceoName: "Salih Yasin",
      ceoBio: "Karışık teknik terimlerden sıkılan yerel esnaflar için doğrudan, güzel ve yüksek kârlı dijital kanallar inşa ediyoruz.",
      ceoAction: "Doğrudan Bağlantı Kurun",
      instLink: "Instagram Masası",
      lnkLink: "LinkedIn Profili",
      gitLink: "GitHub Arşivi"
    },
    simulator: {
      badge: "Etkileşimli Ürün Demosu",
      title: "Doğrudan Telefona Sipariş Sihri",
      subtitle: "Çoğu sipariş uygulaması satışlarınızdan %15-%30 kesinti yapar. Şablonlarımız tüm aracıları devre dışı bırakır. Aşağıda bir siparişi özelleştirin ve mükemmel bir WhatsApp mesajına dönüşmesini izleyin.",
      sectionTitle: "1. Siparişinizi Yapılandırın",
      sandboxMenu: "Test Menüsü",
      fullName: "Adınız Soyadınız",
      fulfillment: "Teslimat Yöntemi",
      pickup: "Kendim Alacağım",
      delivery: "Adrese Teslim",
      kitchenNotes: "Mutfak Notu",
      simulateOrder: "Siparişi Simüle Et",
      whatsappTest: "WhatsApp testi",
      sentStatus: "Sipariş Gönderildi!",
      dispatchedDesc: "Biçimlendirilmiş sipariş metni anında satıcının telefonuna iletildi!",
      latency: "gecikme: 0.08s | maliyet: $0.00",
      clickToOrderPlaceholder: "Sipariş ver'e tıklayın...",
      customerPlaceholder: "Örn. Ahmet Yılmaz",
      notesPlaceholder: "Örn. Acı olsun, soğansız, alerji detayları",
      assistHeader: "🐫 Masa Asistanı",
      assistGreet: "Merhaba! Sipariş fişinizi oluşturmak için yukarıdaki menü öğelerine tıklayın. Anında aşağıda oluşturulacaktır.",
      previewBadge: "Oluşturuldu"
    },
    services: {
      badge: "Stüdyonun Temel Yetenekleri",
      title: "Nasıl Büyütürüz?",
      subtitle: "Yazılım geliştirme, sosyal organik büyüme ve teknik altyapı entegrasyonlarında eksiksiz bir işçilik sunuyoruz.",
      requestBtn: "Entegrasyon İste",
      customSetupTitle: "Özel bir teknik kuruluma mı ihtiyacınız var?",
      customSetupDesc: "İşletmenizin iş akışına özel API orkestrasyonları, CRM senkronizasyonu, e-ticaret geçişleri ve gelişmiş otomasyon senaryoları tasarlıyoruz.",
      consultDesk: "Stüdyo Masamıza Danışın"
    },
    portfolio: {
      badge: "Canlı Projeler ve Başarı Hikayeleri",
      title: "Etkileşimli Arşivimiz",
      subtitle: "Yerel işletmeler için sunduğumuz gerçek çözümleri inceleyin. Proje planlarını, temel başarı ölçümlerini ve canlı sipariş şablonlarını görmek için kartlara tıklayın.",
      all: "Tüm Çalışmalar",
      ordering: "Sipariş Siteleri",
      social: "Sosyal Medya",
      apps: "Bulut Uygulamaları",
      outcome: "Sonuç:",
      inspect: "Planı ve Sonuçları İncele",
      techOrchestration: "Teknik Entegrasyonlar",
      similarIntegration: "Kurulum Talep Et",
      whatsappChat: "WhatsApp Sohbeti",
      payloadTitle: "İletilen Gerçek Sipariş Metni",
      payloadBadge: "Sıfır Komisyon Fişi",
      caseInspectionDesk: "Vaka İnceleme Masası"
    },
    testimonials: {
      badge: "Yerel Esnafın Sesi",
      title: "Müşteriler tarafından sevildi",
      subtitle: "Yerel markalar kendi kârlarını koruduklarında büyürler. Sipariş sistemlerinin kontrolünü ellerine almalarına nasıl yardımcı olduğumuzu görün.",
      successBanner: "Bir sonraki başarı hikayemiz olmaya hazır mısınız?"
    },
    proposal: {
      badge: "Proje Teklifi Yapılandırıcı",
      title: "Projenizi Planlayın",
      subtitle: "Hizmet kombinasyonunuzu seçin, takviminizi belirleyin ve anında yapılandırılmış bir proje plan taslağı oluşturun.",
      preselectedAlert: "Referans alınan şablon:",
      reset: "Sıfırla",
      capabilitiesHeader: "1. Talep Edilen Yetenekler",
      timelineHeader: "2. Hedeflenen Canlıya Geçiş Süresi",
      brandNameLabel: "İşletme / Marka Adı",
      nicheLabel: "Sektör / Ürün Türü",
      dispatchBtn: "WhatsApp Stüdyosuna Gönder",
      inquiryTitle: "Talep Taslağı Fişi",
      copyBtn: "Taslağı Kopyala",
      copiedBtn: "Kopyalandı!",
      responseLabel: "Geri dönüş süresi: <1 saat",
      timelineExpress: "Hızlı (Express)",
      timelineClassic: "Klasik (Classic)",
      timelineCustom: "Özel (Custom)",
      timelineExpressSub: "1-2 hafta",
      timelineClassicSub: "3-4 hafta",
      timelineCustomSub: "Özel ölçek"
    },
    footer: {
      brandDesc: "Yerel markalar için yüksek hızlı sipariş fişleri, doğrudan telefona çalışan web siteleri ve eksiksiz organik sosyal takvimler tasarlıyor ve geliştiriyoruz. Aracı kesintisi yok, saf dijital işçilik.",
      exploreTitle: "Stüdyoyu Keşfet",
      ourCapabilities: "Yeteneklerimiz",
      interactiveDemo: "Canlı Demo",
      successCases: "Başarı Hikayeleri",
      customProposal: "Özel Teklif",
      ourVisionTitle: "Vizyonumuz",
      visionList: ["%0 Komisyon Kesintisi", "Işık Hızında Kod", "Organik Büyüme", "Makul Fiyatlandırma"],
      handcrafted: "Habeşistan'da üretilmiştir (Handcrafted in Habesha)",
      status: "KURULUŞ 2024 ● DOĞRULANMIŞ STATÜ",
      rights: "Camel Studio. Tüm hakları saklıdır.",
      builtFor: "Bağımsız esnafları güçlendirmek için komisyonsuz inşa edilmiştir."
    }
  }
};
