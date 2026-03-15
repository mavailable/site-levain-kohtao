export const business = {
  clientType: 'entreprise-locale' as const,
  name: 'Le Levain de Koh Tao',
  description:
    'Handcrafted French sourdough bakery and café on Koh Tao, Thailand. Stone-baked bread, butter croissants, and unique Thai-French fusion pastries made fresh every morning in Chalok Baan Kao.',
  tagline: 'French Sourdough Bakery & Café on Koh Tao',
  url: 'https://levain-kohtao.com',
  phone: '+66824567891',
  phoneDisplay: '+66 82 456 7891',
  email: 'hello@levain-kohtao.com',
  whatsapp: 'https://wa.me/66824567891',
  address: {
    street: '18/4 Moo 3, Chalok Baan Kao',
    city: 'Koh Tao',
    postalCode: '84360',
    region: 'Surat Thani',
    country: 'TH',
    full: '18/4 Moo 3, Chalok Baan Kao, Koh Tao 84360, Thailand',
  },
  geo: {
    latitude: 10.0956,
    longitude: 99.837,
  },
  founder: 'Jean-Marc Delatour',
  foundingDate: '2022',
  hours: [
    { day: 'Monday', open: '06:30', close: '14:00' },
    { day: 'Tuesday', open: '06:30', close: '14:00' },
    { day: 'Wednesday', open: null, close: null },
    { day: 'Thursday', open: '06:30', close: '14:00' },
    { day: 'Friday', open: '06:30', close: '14:00' },
    { day: 'Saturday', open: '06:30', close: '15:00' },
    { day: 'Sunday', open: '06:30', close: '15:00' },
  ],
  hoursDisplay: 'Mon-Tue & Thu-Fri: 6:30–14:00 · Sat-Sun: 6:30–15:00 · Wed: Closed',
  social: {
    instagram: 'https://www.instagram.com/levain_kohtao',
    facebook: 'https://www.facebook.com/levainkohtao',
    tripadvisor: 'https://www.tripadvisor.com/Restaurant-Le_Levain_de_Koh_Tao',
  },
  rating: {
    value: '4.8',
    count: 247,
    platform: 'Google',
  },
  seo: {
    defaultTitle: 'Le Levain de Koh Tao — French Sourdough Bakery & Café',
    defaultDescription:
      'Handcrafted sourdough bread, French pastries and Thai-inspired creations baked fresh daily in Chalok Baan Kao, Koh Tao. Open from 6:30 AM.',
    ogImage: '/images/og-image.jpg',
  },
} as const;
