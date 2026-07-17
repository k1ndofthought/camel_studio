import { Service, PortfolioItem, Testimonial } from './types';

export const servicesData: Service[] = [
  {
    id: 'ordering',
    title: 'Direct-to-Phone Ordering Sites',
    desc: 'No commissions, no middle-man. We craft beautiful, blazing-fast single-page menus that format customer requests and send them straight to your phone via WhatsApp or Telegram.',
    iconName: 'PhoneCall',
    benefits: [
      '0% commission cuts (keep 100% of your earnings)',
      'Customers order in 2 simple taps (no login required)',
      'Formatted, structured messages land instantly in your chat',
      'Perfect for local bakeries, cafes, delivery services, and shops'
    ]
  },
  {
    id: 'social',
    title: 'Social Media Management',
    desc: 'Turn casual scrollers into loyal customers. We curate cohesive grids, design high-quality visual content, write evocative copy, and edit organic Reels and TikToks that sell your brand story.',
    iconName: 'Instagram',
    benefits: [
      'Cohesive, premium feed aesthetic designed for your brand',
      'Vertical video editing designed to trigger organic algorithmic pushes',
      'Done-for-you captions and hashtag strategies targeting local search',
      'Full monthly content calendars with zero stress on your plate'
    ]
  },
  {
    id: 'shipping',
    title: 'Automated Shipping & APIs',
    desc: 'Tired of manually copy-pasting customer delivery details? We integrate your online channels directly with domestic and international courier APIs for instant label printing and automated live rates.',
    iconName: 'Truck',
    benefits: [
      'Automated rate calculation based on customer weight/distance',
      'One-click shipping label generation at your packing desk',
      'Real-time transit updates sent directly to your database',
      'Eliminates delivery typos and logistics bottlenecks'
    ]
  },
  {
    id: 'deployment',
    title: 'Application Deployment & Cloud Hosting',
    desc: 'Power your custom applications, client portals, or internal databases with enterprise-grade serverless deployments. We handle full CDN routing, edge functions, and secure hosting setups.',
    iconName: 'CloudLightning',
    benefits: [
      'Global edge latency of under 50ms with automatic failovers',
      'Automated deployment pipelines hooked directly to GitHub',
      'Configured SSL encryption and rigid server security rules',
      'Hosting on premium serverless architectures (Vercel, Cloud Run)'
    ]
  }
];

export const portfolioData: PortfolioItem[] = [
  {
    id: 'camel-bakery',
    name: 'Camel & Co. Sourdough Bakery',
    category: 'ordering',
    desc: 'A gorgeous, warm sandy-colored preorder slip web application built for local organic pickup.',
    longDesc: 'Camel & Co. Bakery wanted to escape aggressive commission rates from local food aggregators. We designed an extremely responsive, lightweight ordering app. Sourdough loaves, croissants, and morning drinks can be customized, calculated, and dispatched to Sarah’s business WhatsApp in seconds.',
    link: '#',
    results: 'Increased preorder volume by 32% while fully eliminating external marketplace commission fees.',
    stats: [
      { label: 'Sales Increase', value: '+32%' },
      { label: 'Commission Saved', value: '$1,200/mo' },
      { label: 'Customer Checkout', value: '2 Taps' }
    ],
    tags: ['React', 'Tailwind CSS', 'WhatsApp Integration', 'Local Persistence'],
    mockupText: `📋 *NEW BAKERY ORDER*
----------------------------------
👤 *Name:* Sarah Jenkins
📞 *Phone:* +1 (555) 234-5678
🚚 *Type:* Shop Pickup (10:30 AM)
----------------------------------
🛒 *Items:*
• 1x Sourdough Country Loaf ($8.50)
• 2x Almond Croissant ($4.50/ea)
• 1x Cold Brew Coffee - Oat Milk ($4.50)
----------------------------------
💰 *Total:* $22.00
💬 *Note:* Please slice the sourdough! Thank you!`
  },
  {
    id: 'midnight-brew',
    name: 'Midnight Brew Espresso Delivery',
    category: 'ordering',
    desc: 'Sleek dark-mode menu designed for fast-paced espresso deliveries in financial centers.',
    longDesc: 'A downtown cafe wanted to serve nearby high-rise corporate offices directly. We designed a keyboard-friendly, rapid-fire ordering screen that loads in under 0.4 seconds, tracks customer office numbers automatically, and channels structured delivery sheets to the barista’s tablet Telegram group.',
    link: '#',
    results: 'Drove 450+ recurring office orders within the very first month of deployment.',
    stats: [
      { label: 'Load Time', value: '0.4s' },
      { label: 'Monthly Orders', value: '450+' },
      { label: 'Repeat Customers', value: '78%' }
    ],
    tags: ['Dark Mode PWA', 'Telegram API', 'Vercel Edge Functions'],
    mockupText: `☕️ *BARISTA ALERT (DELIVERY)*
----------------------------------
🏢 *Office:* Apex Towers, Floor 12, Suite 1204
👤 *Client:* Alex Mercer
📞 *Contact:* +1 (555) 987-6543
----------------------------------
⚡️ *Order:*
• 2x Double Macchiato ($3.50/ea)
• 1x Matcha Latte - Oat Milk ($5.00)
• 1x Flat White - Whole Milk ($4.50)
----------------------------------
💵 *Payment Method:* Cash on Delivery
💰 *Total Order:* $16.50
⏱️ *Expected delivery:* ASAP`
  },
  {
    id: 'zenith-apparel',
    name: 'Zenith Organic Apparel Feed',
    category: 'social',
    desc: 'Complete aesthetic branding, high-end content direction, and calendar automation for minimalist wear.',
    longDesc: 'Zenith Apparel crafted premium organic linen apparel but lacked visual coherence online. We conceptualized a minimalist flat-lay photoshoot direction, structured high-impact vertical Reels of the fabric drape, wrote elegant captions, and managed daily publishing pipelines.',
    link: '#',
    results: 'Acquired 12.4k premium followers in under 60 days purely through organic, zero-ad vertical content.',
    stats: [
      { label: 'Follower Growth', value: '+12.4k' },
      { label: 'Organic Reach', value: '250k+' },
      { label: 'Marketing Ad Spend', value: '$0' }
    ],
    tags: ['Aesthetic Grid curation', 'Shortform Reels Editing', 'Copywriting'],
    mockupText: `✨ *CAMEL STUDIO SOCIAL FEED BLUEPRINT*
----------------------------------
📸 *Aesthetic Concept:* Warm shadows, raw linen texture, high contrast minimal spacing.
📱 *High-Performance Reel Format:* "3 Mistakes in Styling Summer Linen" (120k views).
✍️ *Caption Draft:* "Spun from earth, draped for heat. The Organic Linen Kimono is woven to let the body breathe. Edition 01 now available."`
  },
  {
    id: 'atlas-cargo',
    name: 'Atlas Global Logistics Gateway',
    category: 'apps',
    desc: 'Automated customs rate compiler and domestic courier API bridging international e-commerce.',
    longDesc: 'Atlas Cargo was losing hours daily to copy-pasting customs tariff numbers and booking parcel pickups. We built a microservice that automatically aggregates orders from client stores, checks dimensions against carrier databases, applies dynamic bulk rates, and shoots printable PDFs to warehouse terminals.',
    link: '#',
    results: 'Replaced manual administrative bookings entirely, cutting order-to-label latency down to seconds.',
    stats: [
      { label: 'Label Gen Speed', value: '4.2 seconds' },
      { label: 'Accuracy Rate', value: '100%' },
      { label: 'Staff Hours Reclaimed', value: '24h/week' }
    ],
    tags: ['Custom Node API', 'Logistics Integrations', 'Automated PDF Engine'],
    mockupText: `📦 *ATLAS SYSTEM LOG*
----------------------------------
[INFO] Shopify Order #4802 Webhook received.
[DB] Mapping addresses: UK to DE.
[API] Queried DHL Express live rates: €14.85.
[SYSTEM] Generating Customs Invoice & Label PDF...
[PRINT] Executed label trigger. Done in 4.2s.`
  },
  {
    id: 'saffron-bistro',
    name: 'Saffron Mediterranean Bistro',
    category: 'branding',
    desc: 'Elegant visual system, dine-in QR code order slips, and organic aesthetic transformation.',
    longDesc: 'Saffron Bistro needed a cohesive narrative from the physical table layout to their digital presence. We created an elegant terracotta and ink typography visual brand, printed menus, and programmed a lightweight mobile menu accessed via custom laser-etched brass QR table markers.',
    link: '#',
    results: 'Streamlined peak Friday night orders, cutting table turnaround times while increasing table spend.',
    stats: [
      { label: 'Dine-In Spend', value: '+18%' },
      { label: 'QR Menu Scans', value: '3,800/mo' },
      { label: 'Customer Rating', value: '4.9/5' }
    ],
    tags: ['Identity Design', 'QR Menu System', 'Menu Engineering'],
    mockupText: `🛎️ *TABLE 14 CALL*
----------------------------------
📍 *Saffron Dine-In Session #89*
⏱️ *Time:* 8:15 PM
----------------------------------
🍽️ *Order:*
• 1x Mezze Platter ($18.00)
• 2x Wood-Fired Lamb Shoulder ($34.00/ea)
• 1x House Orange Wine ($12.00)
----------------------------------
💰 *Total:* $98.00`
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    quote: 'Our preorder sourdough volume shot up 30% almost instantly. Regulars love that they can book their loaves in two taps with no login nonsense. Our margins have never been better now that delivery portals aren’t biting off chunks.',
    author: 'Sarah Jenkins',
    role: 'Founder & Head Baker',
    business: 'Camel & Co. Bakery',
    rating: 5
  },
  {
    id: '2',
    quote: 'Camel Studio literally keeps our coffee shop flowing. We get orders directly inside our team Telegram channel. Customers in nearby corporate high-rises are ordering entire trays, and we pay $0 in food delivery commissions.',
    author: 'Emre Tekin',
    role: 'Operations Director',
    business: 'Midnight Brew Coffee',
    rating: 5
  },
  {
    id: '3',
    quote: 'Their social media curation is top-tier. They captured our raw fabric feel perfectly. We went from struggling to get 20 likes to having reels hit 100k views, bringing in customers who directly cite our Instagram page.',
    author: 'Lina Vance',
    role: 'Creative Director',
    business: 'Zenith Minimalist Apparel',
    rating: 5
  }
];
