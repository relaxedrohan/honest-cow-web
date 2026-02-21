export const PRODUCTS = [
  {
    id: 'cow-milk',
    name: 'Fresh Cow Milk',
    category: 'MILK',
    milkType: 'COW',
    price: 65,
    unit: 'Litre',
    image: '/images/products/cow-milk.svg',
    description: 'Pure, farm-fresh cow milk from heritage Indian breeds. Collected and delivered the same day.',
    features: ['No preservatives', 'Daily tested', 'Farm-fresh'],
  },
  {
    id: 'buffalo-milk',
    name: 'Buffalo Milk',
    category: 'MILK',
    milkType: 'BUFFALO',
    price: 75,
    unit: 'Litre',
    image: '/images/products/buffalo-milk.svg',
    description: 'Rich and creamy buffalo milk, perfect for making paneer, kheer, and traditional sweets.',
    features: ['High fat content', 'Creamy texture', 'Rich taste'],
  },
  {
    id: 'a2-gir-milk',
    name: 'A2 Gir Cow Milk',
    category: 'MILK',
    milkType: 'A2',
    price: 120,
    unit: 'Litre',
    image: '/images/products/a2-gir-milk.svg',
    description: 'Premium A2 beta-casein milk from purebred Gir cows. Easier to digest and packed with nutrients.',
    features: ['A2 protein', 'Easier to digest', 'Premium quality'],
  },
  {
    id: 'paneer',
    name: 'Fresh Paneer',
    category: 'PANEER',
    price: 320,
    unit: 'Kg',
    image: '/images/products/paneer.svg',
    description: 'Soft, fresh paneer made daily from our pure cow milk. No preservatives or additives.',
    features: ['Made daily', 'Pure cow milk', 'Soft texture'],
  },
  {
    id: 'ghee',
    name: 'Desi Cow Ghee',
    category: 'GHEE',
    price: 650,
    unit: 'Litre',
    image: '/images/products/ghee.svg',
    description: 'Traditional bilona method ghee from A2 cow milk. Rich aroma and golden color.',
    features: ['Bilona method', 'A2 cow milk', 'Rich aroma'],
  },
  {
    id: 'curd',
    name: 'Fresh Curd',
    category: 'CURD',
    price: 60,
    unit: 'Kg',
    image: '/images/products/curd.svg',
    description: 'Thick, creamy curd set from our fresh cow milk. Perfect for daily consumption.',
    features: ['Set daily', 'Probiotic-rich', 'Thick & creamy'],
  },
  {
    id: 'buttermilk',
    name: 'Fresh Buttermilk',
    category: 'BUTTERMILK',
    price: 30,
    unit: 'Litre',
    image: '/images/products/buttermilk.svg',
    description: 'Light and refreshing buttermilk, naturally churned. A traditional Indian digestive drink.',
    features: ['Naturally churned', 'Light & refreshing', 'Digestive'],
  },
];

export const HERITAGE_BREEDS = [
  {
    name: 'Gir',
    origin: 'Gujarat',
    image: '/images/cows/gir.svg',
    description: 'The Gir breed is one of the principal Zebu breeds originating from the Gir forest of Gujarat. Known worldwide for their A2 milk quality.',
    milkCharacteristics: 'Rich in A2 beta-casein protein, easier to digest, naturally sweet taste',
    avgYield: '12L/day',
  },
  {
    name: 'Sahiwal',
    origin: 'Punjab',
    image: '/images/cows/sahiwal.svg',
    description: 'Sahiwal is one of the best dairy breeds of India and Pakistan. Known for heat tolerance and disease resistance.',
    milkCharacteristics: 'High fat content (5-6%), rich and creamy, excellent for ghee making',
    avgYield: '10L/day',
  },
  {
    name: 'Red Sindhi',
    origin: 'Sindh / Rajasthan',
    image: '/images/cows/red-sindhi.svg',
    description: 'Red Sindhi cattle are hardy and adaptable, thriving in hot and arid climates. Valued for their consistent milk production.',
    milkCharacteristics: 'Balanced fat and protein, ideal for everyday drinking, mild and pleasant taste',
    avgYield: '8L/day',
  },
];

export const PROCESS_STEPS = {
  feeding: {
    title: 'Herbal & Organic Feeding',
    subtitle: 'What our cows eat matters',
    steps: [
      {
        title: 'Organic Fodder',
        description: 'Our cows graze on pesticide-free green fodder grown on our own farm. We grow Napier grass, Lucerne, and seasonal greens organically.',
      },
      {
        title: 'Herbal Supplements',
        description: 'We add turmeric, ajwain, methi (fenugreek), and jaggery to their diet. These traditional Ayurvedic herbs boost immunity and improve milk quality.',
      },
      {
        title: 'Clean Water & Minerals',
        description: 'Fresh, filtered water available 24/7. Natural mineral supplements including rock salt, calcium, and phosphorus for bone health.',
      },
      {
        title: 'No Hormones, No Antibiotics',
        description: 'We never use growth hormones or routine antibiotics. Our cows produce milk naturally, at their own pace.',
      },
    ],
  },
  collection: {
    title: 'Hygienic Collection',
    subtitle: 'From udder to container in minutes',
    steps: [
      {
        title: 'Morning Collection (5:30 AM)',
        description: 'First milking session captures approximately 55% of daily yield. Cows are calm and well-rested, producing the richest milk.',
      },
      {
        title: 'Evening Collection (4:30 PM)',
        description: 'Second session captures the remaining 45%. Evening milk has slightly higher fat content.',
      },
      {
        title: 'Stainless Steel Equipment',
        description: 'All milking equipment is medical-grade stainless steel, steam-sterilized before every session.',
      },
      {
        title: 'Immediate Chilling',
        description: 'Milk is chilled to 4°C within 30 minutes of collection to preserve freshness and prevent bacterial growth.',
      },
    ],
  },
  quality: {
    title: 'Quality Testing',
    subtitle: 'Every batch, every day',
    steps: [
      {
        title: 'Fat Content Analysis',
        description: 'Every batch is tested for fat percentage using a Gerber method analyzer. We maintain consistent 3.5-6% fat across breeds.',
      },
      {
        title: 'Adulteration Check',
        description: 'Lactometer and chemical tests ensure zero adulteration — no added water, starch, urea, or detergent.',
      },
      {
        title: 'Bacterial Count',
        description: 'Regular MBRT (Methylene Blue Reduction Test) ensures bacterial count stays well within FSSAI safe limits.',
      },
      {
        title: 'Freshness Certification',
        description: 'Each delivery batch gets a daily freshness certificate with collection time, fat %, and quality grade.',
      },
    ],
  },
  delivery: {
    title: 'Farm-to-Door Delivery',
    subtitle: 'Fresh at your doorstep by 7 AM',
    steps: [
      {
        title: 'Insulated Packaging',
        description: 'Milk is packed in food-grade pouches inside insulated carriers to maintain the cold chain throughout delivery.',
      },
      {
        title: 'Same-Day Delivery',
        description: 'Milk collected in the morning is delivered to your doorstep the same day. Maximum farm-to-door time: 6 hours.',
      },
      {
        title: 'GPS-Tracked Routes',
        description: 'Every delivery vehicle is GPS-tracked. You can see your delivery status in real-time on the Honest Cow app.',
      },
      {
        title: 'Doorstep by 7 AM',
        description: 'Our delivery partners ensure your milk is at your doorstep before 7 AM, every single day.',
      },
    ],
  },
};

export const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    city: 'Jaipur',
    rating: 5,
    quote: 'The A2 milk quality is outstanding. My children love the taste and I love knowing exactly where it comes from. No more guessing with packaged milk.',
  },
  {
    name: 'Rajesh Patel',
    city: 'Ahmedabad',
    rating: 5,
    quote: 'We switched to Honest Cow 6 months ago. The paneer is incredibly soft and fresh — nothing like the store-bought variety. Highly recommended!',
  },
  {
    name: 'Anita Desai',
    city: 'Mumbai',
    rating: 5,
    quote: 'As a mother of two, I was always worried about milk quality. Honest Cow gives me peace of mind with their daily testing reports. The ghee is amazing too!',
  },
  {
    name: 'Dr. Vikram Singh',
    city: 'Delhi',
    rating: 5,
    quote: 'I recommend A2 milk to many of my patients. Honest Cow delivers genuine Gir cow A2 milk — I have verified their farm practices personally.',
  },
];

export const STATS = [
  { value: 500, suffix: '+', label: 'Happy Families' },
  { value: 50, suffix: '+', label: 'Heritage Cows' },
  { value: 365, suffix: '', label: 'Days Fresh Delivery' },
  { value: 100, suffix: '%', label: 'Organic Feed' },
];

export const WHY_CHOOSE_US = [
  {
    icon: '🐄',
    title: 'Heritage Breeds',
    description: 'Gir, Sahiwal & Red Sindhi — India\'s finest dairy breeds known for superior milk quality.',
  },
  {
    icon: '🌿',
    title: 'Herbal Feeding',
    description: 'Our cows eat organic fodder with Ayurvedic herbs — turmeric, fenugreek & more.',
  },
  {
    icon: '🔬',
    title: 'Daily Testing',
    description: 'Every batch tested for fat content, adulteration & bacterial count before delivery.',
  },
  {
    icon: '🚚',
    title: 'Farm to Door',
    description: 'Collected in the morning, delivered to your doorstep the same day by 7 AM.',
  },
  {
    icon: '🚫',
    title: 'No Preservatives',
    description: 'Zero hormones, antibiotics, preservatives or additives. Pure milk, as nature intended.',
  },
  {
    icon: '📱',
    title: 'App Convenience',
    description: 'Subscribe, pause, track deliveries & manage your wallet — all from the Honest Cow app.',
  },
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/process', label: 'Our Process' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_LINKS = {
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/process', label: 'Our Process' },
    { href: '/products', label: 'Products' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/service-policy', label: 'Service Policy' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
  ],
};

export const COMPANY_INFO = {
  name: 'Honest Cow',
  tagline: 'Pure Organic Dairy, Delivered Daily',
  phone: '+91 98765 43210',
  email: 'hello@honestcow.in',
  address: 'Honest Cow Dairy Farm, Village Sundarpura, Jaipur, Rajasthan 302012',
  hours: 'Mon - Sun: 6:00 AM - 8:00 PM',
};
