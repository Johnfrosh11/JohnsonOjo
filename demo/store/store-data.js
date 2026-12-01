/* ===== Store settings ===================================================
   PAYSTACK_KEY: paste a Paystack PUBLIC TEST key (starts with pk_test_) to
   take real test-mode card payments. Leave "" for safe demo mode.
   Never put a live key or a secret key here.                              */
const STORE = { name: "Adire & Co.", currency: "₦", PAYSTACK_KEY: "" };
const ZONES = [
  { id: "mainland", name: "Lagos Mainland", fee: 2500, eta: "1–2 days" },
  { id: "island",   name: "Lagos Island & Lekki", fee: 3500, eta: "1–2 days" },
  { id: "abuja",    name: "Abuja", fee: 5500, eta: "2–4 days" },
  { id: "states",   name: "Other states", fee: 7000, eta: "3–6 days" },
  { id: "pickup",   name: "Pick up in Yaba (free)", fee: 0, eta: "Same day" }
];
const PRODUCTS = [
  { id: 1, name: "Indigo Moon Adire Fabric (6 yards)", cat: "Fabrics", price: 28000, pal: ["#1e3a8a","#dbeafe"], pat: "circles", desc: "Hand-dyed cotton adire with a resist-dyed moon pattern. Enough for a full outfit.", sizes: [] },
  { id: 2, name: "Eleko Stripe Kaftan", cat: "Clothing", price: 45000, pal: ["#172554","#bfdbfe"], pat: "stripes", desc: "Relaxed-fit kaftan in breathable adire cotton. Unisex.", sizes: ["S","M","L","XL"] },
  { id: 3, name: "Oniko Tie-Dye Head Wrap", cat: "Accessories", price: 9500, pal: ["#3730a3","#e0e7ff"], pat: "rings", desc: "Extra-long head wrap, tie-dyed in deep indigo rings.", sizes: [] },
  { id: 4, name: "Abeokuta Market Tote", cat: "Accessories", price: 14500, pal: ["#0f766e","#ccfbf1"], pat: "grid", desc: "Sturdy lined tote with an inside zip pocket. Fits a laptop.", sizes: [] },
  { id: 5, name: "Sunset Batik Throw Pillow", cat: "Home", price: 12000, pal: ["#9a3412","#ffedd5"], pat: "waves", desc: "Batik cushion cover with a hidden zip. Insert included.", sizes: [] },
  { id: 6, name: "Night Garden Adire Shirt", cat: "Clothing", price: 32000, pal: ["#1e1b4b","#c7d2fe"], pat: "leaves", desc: "Short-sleeve shirt, tailored fit, in a botanical adire print.", sizes: ["S","M","L","XL","XXL"] },
  { id: 7, name: "Ocean Ripple Fabric (3 yards)", cat: "Fabrics", price: 16500, pal: ["#075985","#e0f2fe"], pat: "waves", desc: "Lightweight adire for tops, scarves and kids' wear.", sizes: [] },
  { id: 8, name: "Royal Dots Table Runner", cat: "Home", price: 10500, pal: ["#4c1d95","#ede9fe"], pat: "dots", desc: "Two-metre runner for dining tables and events.", sizes: [] },
  { id: 9, name: "Indigo Bucket Hat", cat: "Accessories", price: 7500, pal: ["#1e40af","#dbeafe"], pat: "stripes", desc: "Reversible bucket hat: adire on one side, plain on the other.", sizes: ["One size"] },
  { id: 10, name: "Ankara Fusion Agbada Set", cat: "Clothing", price: 85000, pal: ["#7c2d12","#fde68a"], pat: "diamonds", desc: "Three-piece set for weddings and owambe. Made to your measurements.", sizes: ["M","L","XL","Custom"] },
  { id: 11, name: "Kampala Wax Fabric (6 yards)", cat: "Fabrics", price: 24000, pal: ["#065f46","#d1fae5"], pat: "diamonds", desc: "Crackle-wax kampala in a deep forest green.", sizes: [] },
  { id: 12, name: "Adire Coaster Set (6)", cat: "Home", price: 6000, pal: ["#1e3a8a","#e0e7ff"], pat: "rings", desc: "Cork-backed fabric coasters. A great gift.", sizes: [] }
];
