export const business = {
  name: 'Mlima Café',
  tagline: 'Slow-brewed coffee · fresh brunch · easy weekends',
  address: 'Plot 17, Haile Selassie Rd, Masaki, Dar es Salaam',
  phone: '+255 754 123 456',
  email: 'hello@mlimacafe.co.tz',
  // Used for the embedded map. Approximate Masaki, Dar es Salaam.
  geo: { lat: -6.7395, lng: 39.2807 },
  // hours indexed by weekday: 0 = Sunday … 6 = Saturday. Use 24h "HH:mm" strings.
  weeklyHours: {
    0: { open: '08:00', close: '18:00' },
    1: { open: '07:00', close: '20:00' },
    2: { open: '07:00', close: '20:00' },
    3: { open: '07:00', close: '20:00' },
    4: { open: '07:00', close: '20:00' },
    5: { open: '07:00', close: '22:00' },
    6: { open: '07:00', close: '22:00' },
  },
  // Display rows for footer / contact pages.
  hours: [
    { day: 'Mon – Thu', time: '07:00 – 20:00' },
    { day: 'Fri – Sat', time: '07:00 – 22:00' },
    { day: 'Sun', time: '08:00 – 18:00' },
  ],
  socials: {
    instagram: 'https://instagram.com/mlimacafe',
    facebook: 'https://facebook.com/mlimacafe',
    whatsapp: 'https://wa.me/255754123456',
  },
};

// Returns { open: boolean, label: string } using business.weeklyHours
// and the user's local time. "Open · until 20:00" / "Closed · opens 07:00 tomorrow".
export function getOpenStatus(now = new Date(), hours = business.weeklyHours) {
  const today = hours[now.getDay()];
  const cur = now.getHours() * 60 + now.getMinutes();
  const toMin = (s) => {
    const [h, m] = s.split(':').map(Number);
    return h * 60 + m;
  };
  if (today) {
    const open = toMin(today.open);
    const close = toMin(today.close);
    if (cur >= open && cur < close) {
      return { open: true, label: `Open now · until ${today.close}` };
    }
    if (cur < open) {
      return { open: false, label: `Closed · opens at ${today.open}` };
    }
  }
  // Find next opening day
  for (let i = 1; i <= 7; i++) {
    const d = (now.getDay() + i) % 7;
    const next = hours[d];
    if (next) {
      const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d];
      return { open: false, label: `Closed · opens ${dayName} ${next.open}` };
    }
  }
  return { open: false, label: 'Closed' };
}

export const heroImage =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1800&q=80';

export const featured = [
  {
    title: 'Single-origin espresso',
    body: 'We roast in small batches and pull every shot on a La Marzocco — bright, balanced, never bitter.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80',
    alt: 'A shot of espresso being poured into a small cup',
  },
  {
    title: 'All-day brunch',
    body: 'Sourdough, shakshuka, banana bread French toast — built from suppliers we know by name.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
    alt: 'Brunch spread on a wooden table',
  },
  {
    title: 'Acoustic Fridays',
    body: 'Live local musicians from 7 pm every Friday. Filter coffee, dessert plates, and a slower pace.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
    alt: 'An acoustic guitar resting against a chair',
  },
];

export const menuSections = [
  {
    name: 'Espresso bar',
    items: [
      { name: 'Espresso', desc: 'Double shot, house blend', price: 'TSh 4,000' },
      { name: 'Flat white', desc: 'Steamed full-cream milk', price: 'TSh 6,500' },
      { name: 'Cappuccino', desc: 'Dry foam, cocoa dusted', price: 'TSh 6,500' },
      { name: 'Iced latte', desc: 'Cold milk, two shots, ice', price: 'TSh 7,500' },
      { name: 'Mocha', desc: 'House ganache, whipped cream', price: 'TSh 8,000' },
    ],
  },
  {
    name: 'Brunch',
    items: [
      { name: 'Mlima shakshuka', desc: 'Eggs, peppers, harissa, sourdough', price: 'TSh 16,000' },
      { name: 'Avocado smash', desc: 'Sourdough, feta, chili oil, lime', price: 'TSh 14,000' },
      { name: 'Banana bread French toast', desc: 'Caramelised banana, mascarpone', price: 'TSh 15,000' },
      { name: 'Breakfast bowl', desc: 'Coconut yogurt, granola, seasonal fruit', price: 'TSh 12,000' },
    ],
  },
  {
    name: 'From the kitchen',
    items: [
      { name: 'Slow-roast chicken sandwich', desc: 'Aïoli, pickled onion, sourdough', price: 'TSh 18,000' },
      { name: 'Grilled halloumi wrap', desc: 'Hummus, salad, mint yogurt', price: 'TSh 16,000' },
      { name: 'Garden bowl', desc: 'Quinoa, roasted veg, tahini', price: 'TSh 17,000' },
      { name: 'Tomato & basil pasta', desc: 'Fresh tagliatelle, parmesan', price: 'TSh 18,000' },
    ],
  },
  {
    name: 'Sweet things',
    items: [
      { name: 'Cardamom croissant', desc: 'Baked fresh daily', price: 'TSh 5,500' },
      { name: 'Chocolate babka', desc: '70% dark, brown butter', price: 'TSh 6,500' },
      { name: 'Lemon olive-oil cake', desc: 'Crème fraîche', price: 'TSh 7,000' },
    ],
  },
];

export const gallery = [
  { src: 'https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?auto=format&fit=crop&w=1200&q=80', alt: 'Latte art in a white ceramic cup' },
  { src: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=1200&q=80', alt: 'Sun-lit pastries on a wooden counter' },
  { src: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80', alt: 'Café interior with hanging plants and warm light' },
  { src: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=80', alt: 'Fresh-baked croissants in a basket' },
  { src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80', alt: 'Acoustic guitar resting against a wooden chair' },
  { src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1200&q=80', alt: 'Flat white in a small cup with saucer' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80', alt: 'Filter coffee being poured from a kettle' },
  { src: 'https://images.unsplash.com/photo-1496318447583-f524534e9ce1?auto=format&fit=crop&w=1200&q=80', alt: 'Brunch plate of poached eggs on sourdough' },
];

export const testimonials = [
  {
    quote: 'My favourite weekend spot in Masaki. The flat white is consistently the best in town.',
    name: 'Rehema A.',
    role: 'Regular guest',
  },
  {
    quote: 'We hosted a small launch dinner upstairs — the team was effortless to work with.',
    name: 'Tariq M.',
    role: 'Studio owner',
  },
  {
    quote: 'You walk in for a coffee and end up staying three hours. Good wifi, no rushing.',
    name: 'Linnea K.',
    role: 'Remote designer',
  },
];

export const values = [
  { title: 'Sourced locally', body: 'Beans from Mbeya & Kilimanjaro. Eggs, herbs and greens from farmers we visit ourselves.' },
  { title: 'Made in small batches', body: 'Roast on Mondays, bake every morning. Nothing sits more than a day.' },
  { title: 'A room you can stay in', body: 'Plug points, fast wifi, music that isn’t too loud — built for one cup or four hours.' },
];
