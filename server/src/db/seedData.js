// Dummy catalogue data for Saharsha Gifts.
// If you add products in the Admin Panel later, they'll simply appear alongside these.

export const categories = [
  { id: "mugs", name: "Mugs & Drinkware", tagline: "Personalized mugs for every mood", art_type: "mug", sort_order: 1 },
  { id: "frames", name: "Photo Frames", tagline: "Frame the moments that matter", art_type: "frame", sort_order: 2 },
  { id: "cushions", name: "Photo Cushions", tagline: "Cozy keepsakes for the home", art_type: "cushion", sort_order: 3 },
  { id: "lamps", name: "LED Lamps & Night Lights", tagline: "Warm glow, warmer memories", art_type: "lamp", sort_order: 4 },
  { id: "hampers", name: "Gift Hampers", tagline: "Curated boxes for every occasion", art_type: "giftbox", sort_order: 5 },
  { id: "decor", name: "Home Decor & Candles", tagline: "Little things, big happiness", art_type: "dome", sort_order: 6 },
  { id: "accessories", name: "Personalized Accessories", tagline: "Keychains, diaries & everyday carry", art_type: "keychain", sort_order: 7 },
];

export const products = [
  // ---- Mugs ----
  { id: "p1", name: "You & Me Mug", category_id: "mugs", metal: "Ceramic", gemstone: "Personalized", price: 499, mrp: 649, rating: 4.7, review_count: 2153, badge: "Bestseller", theme: "rose",
    description: "A classic ceramic mug printed with your favorite couple photo — the perfect everyday reminder of someone special.",
    details: ["Premium ceramic build", "Dishwasher & microwave safe", "Vivid, fade-resistant print", "Pink interior glaze"] },
  { id: "p2", name: "Name Mug", category_id: "mugs", metal: "Ceramic", gemstone: "Customized", price: 499, mrp: 599, rating: 4.6, review_count: 341, badge: "Personalized", theme: "blush",
    description: "A simple, elegant mug personalized with any name in a flowing script font — a thoughtful everyday gift.",
    details: ["Custom name printing", "Ceramic, 325ml capacity", "Gift-boxed on request", "Dishwasher safe"] },
  { id: "p3", name: "Good Vibes Mug", category_id: "mugs", metal: "Ceramic", gemstone: "Printed", price: 449, mrp: 599, rating: 4.5, review_count: 187, badge: null, theme: "festive",
    description: "A cheerful mug with a playful 'good vibes' print — small enough to gift, cheerful enough to keep.",
    details: ["Bright festive print", "Ceramic, standard size", "Great add-on gift", "Dishwasher safe"] },

  // ---- Photo Frames ----
  { id: "p4", name: "Memory Collage Frame", category_id: "frames", metal: "Wood", gemstone: "Collage", price: 899, mrp: 1199, rating: 4.6, review_count: 982, badge: "Bestseller", theme: "wood",
    description: "A tabletop easel frame holding six of your favorite photos in a clean grid layout — perfect for family memories.",
    details: ["Solid wood easel stand", "Holds 6 photos", "Ready to display, no drilling", "Matte black photo mounts"] },
  { id: "p5", name: "Engraved Wood Frame", category_id: "frames", metal: "Wood", gemstone: "Engraved", price: 899, mrp: 1099, rating: 4.7, review_count: 231, badge: "Personalized", theme: "wood",
    description: "A rustic engraved wooden plaque featuring a laser-etched portrait and a family name — a timeless keepsake.",
    details: ["Laser-engraved wood", "Free-standing wooden base", "Personalized name & date", "Natural finish"] },
  { id: "p6", name: "Always & Forever LED Frame", category_id: "frames", metal: "Acrylic", gemstone: "LED Lit", price: 1299, mrp: 1599, rating: 4.6, review_count: 156, badge: "Personalized", theme: "rose",
    description: "A backlit acrylic frame with a warm LED glow behind your photo and a custom caption — romantic and modern.",
    details: ["Warm LED backlight", "USB powered", "Custom photo + caption engraving", "Wooden base included"] },

  // ---- Photo Cushions ----
  { id: "p7", name: "Photo Collage Cushion", category_id: "cushions", metal: "Cotton", gemstone: "Personalized", price: 799, mrp: 999, rating: 4.5, review_count: 1879, badge: "Bestseller", theme: "floral",
    description: "A soft cotton cushion printed with a heartfelt collage and message — a cozy gift for any living room.",
    details: ["Soft cotton cover", "Includes cushion filler", "Fade-resistant print", "40x40cm standard size"] },
  { id: "p8", name: "Together Is My Favorite Place Cushion", category_id: "cushions", metal: "Cotton", gemstone: "Printed", price: 799, mrp: 949, rating: 4.6, review_count: 143, badge: "Personalized", theme: "pastel",
    description: "A romantic quote cushion paired with two custom photos, ideal for anniversaries and Valentine's gifting.",
    details: ["Cotton-linen blend cover", "Removable, washable cover", "Two custom photo slots", "Includes soft filler"] },

  // ---- LED Lamps ----
  { id: "p9", name: "Better Together Lamp", category_id: "lamps", metal: "Acrylic", gemstone: "LED Night Lamp", price: 1099, mrp: 1399, rating: 4.6, review_count: 1534, badge: "Bestseller", theme: "gold",
    description: "A charming acrylic night lamp engraved with a couple silhouette and 'Better Together' — glows warm at night.",
    details: ["Warm LED glow", "Wooden base with USB cable", "Engraved acrylic panel", "Great bedside gift"] },
  { id: "p10", name: "Photo LED Lamp", category_id: "lamps", metal: "Acrylic", gemstone: "Personalized", price: 1299, mrp: 1599, rating: 4.7, review_count: 268, badge: "Personalized", theme: "rose",
    description: "Your favorite photo laser-engraved onto an acrylic panel that lights up softly from its wooden base.",
    details: ["Custom photo engraving", "Warm white LED", "USB-powered wooden base", "Compact desk-friendly size"] },
  { id: "p11", name: "Enchanted Rose Dome", category_id: "decor", metal: "Glass", gemstone: "LED Light", price: 1299, mrp: 1599, rating: 4.6, review_count: 1245, badge: "New", theme: "rose",
    description: "A preserved rose beneath a glass dome with fairy lights woven through — a romantic decor piece that lasts.",
    details: ["Glass dome with wooden base", "Warm fairy lights included", "Preserved artificial rose", "Battery operated"] },

  // ---- Gift Hampers ----
  { id: "p12", name: "Love Gift Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Premium Hamper", price: 2199, mrp: 2699, rating: 4.5, review_count: 1067, badge: "New", theme: "festive",
    description: "A romantic hamper with a personalized mug, scented candle, and a heartfelt note card — perfect for anniversaries.",
    details: ["Includes mug, candle & card", "Gift-wrapped with ribbon", "Customizable note card", "Ready to ship in signature box"] },
  { id: "p13", name: "Luxury Indulgence Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Premium Hamper", price: 2499, mrp: 2999, rating: 4.6, review_count: 412, badge: "Bestseller", theme: "gold",
    description: "A perfect blend of treats to pamper and delight — candles, a personalized mug, and fresh flowers in one box.",
    details: ["Premium curated contents", "Fresh flower accents", "Elegant gift box packaging", "Includes personalized note"] },
  { id: "p14", name: "Self Care Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Wellness Hamper", price: 1799, mrp: 2199, rating: 4.5, review_count: 298, badge: null, theme: "pastel",
    description: "Relax, unwind and rejuvenate with self-care essentials — bath products, a soft towel, and calming scents.",
    details: ["Bath & body essentials", "Soft cotton towel included", "Wicker basket packaging", "Great for birthdays"] },
  { id: "p15", name: "Sweet Moments Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Treat Hamper", price: 1499, mrp: 1899, rating: 4.5, review_count: 356, badge: null, theme: "festive",
    description: "Delicious goodies to sweeten every special moment — chocolates, a mug, and fresh blooms in a gift box.",
    details: ["Assorted chocolates & treats", "Personalized mug included", "Fresh flower accents", "Anniversary-ready packaging"] },
  { id: "p16", name: "Warm Wishes Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Comfort Hamper", price: 1899, mrp: 2299, rating: 4.4, review_count: 187, badge: null, theme: "blush",
    description: "Cozy and comforting gifts to show you care — a soft throw, plush teddy, and a heartfelt card.",
    details: ["Soft plush teddy included", "Cozy throw blanket", "Handwritten card option", "Wicker basket packaging"] },
  { id: "p17", name: "Gourmet Delight Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Gourmet Hamper", price: 2299, mrp: 2799, rating: 4.6, review_count: 221, badge: null, theme: "wood",
    description: "A gourmet selection for foodies and connoisseurs — wine, chocolates, nuts and coffee in one elegant crate.",
    details: ["Gourmet snacks & beverages", "Wooden crate packaging", "Great for corporate gifting", "Customizable contents"] },
  { id: "p18", name: "Celebrate Hamper", category_id: "hampers", metal: "Mixed", gemstone: "Celebration Hamper", price: 1599, mrp: 1999, rating: 4.5, review_count: 176, badge: null, theme: "rose",
    description: "Thoughtful picks to make every celebration special — a photo frame, candle, and fresh flowers.",
    details: ["Includes frame & candle", "Fresh flower accents", "Elegant gift box", "Great for housewarmings"] },

  // ---- Personalized Accessories ----
  { id: "p19", name: "Leather Keychain", category_id: "accessories", metal: "Leather", gemstone: "Customized", price: 399, mrp: 499, rating: 4.4, review_count: 1071, badge: null, theme: "classic",
    description: "A genuine leather keychain engraved with a name or message — a small but meaningful everyday gift.",
    details: ["Genuine leather", "Laser-engraved text", "Sturdy keyring hardware", "Compact gift-box packaging"] },
  { id: "p20", name: "Personalized Diary", category_id: "accessories", metal: "Faux Leather", gemstone: "Customized", price: 599, mrp: 749, rating: 4.5, review_count: 214, badge: "Personalized", theme: "blush",
    description: "A soft-cover spiral diary personalized with a name on the front — perfect for journaling or planning.",
    details: ["Faux leather soft cover", "Custom name embossing", "160 ruled pages", "Includes matching pen on request"] },
  { id: "p21", name: "Better Together Keychain Set", category_id: "accessories", metal: "Metal", gemstone: "Couple Set", price: 449, mrp: 599, rating: 4.3, review_count: 98, badge: null, theme: "rose",
    description: "A matching pair of engraved metal keychains for couples — a small daily reminder of togetherness.",
    details: ["Set of 2 keychains", "Engraved metal finish", "Gift-boxed together", "Durable everyday use"] },
];

export const testimonials = [
  { name: "Ritika Sharma", location: "Bengaluru", text_content: "Ordered the Memory Collage Frame for my parents' anniversary — the quality exceeded what I expected from the photos online. Arrived beautifully packed too.", rating: 5, sort_order: 1 },
  { name: "Aditya Menon", location: "Chennai", text_content: "The Better Together Lamp was such a hit as a housewarming gift. Delivery was quick and the engraving was crisp and clear.", rating: 5, sort_order: 2 },
  { name: "Sneha Kapoor", location: "Pune", text_content: "Got the Luxury Indulgence Hamper for a friend's birthday — everything felt premium, from the packaging to the little handwritten note.", rating: 4, sort_order: 3 },
  { name: "Rahul Verma", location: "Delhi", text_content: "Customer support helped me personalize the mug design last minute before a deadline. Genuinely impressed with the responsiveness.", rating: 5, sort_order: 4 },
];

export const heroSlides = [
  { eyebrow: "Gift Happiness. Share Love.", title: "Gift more than\nthings, Gift Emotions.", subtitle: "Thoughtful gifts for every occasion, beautifully curated to make every moment unforgettable.", cta_text: "Shop Now", cta_link: "/shop", theme: "rose", art_type: "giftbox", sort_order: 1 },
  { eyebrow: "New Season", title: "Personalized gifts,\nmade just for them", subtitle: "Photo lamps, engraved frames, and custom keepsakes designed around your story.", cta_text: "Explore Personalized Gifts", cta_link: "/shop/accessories", theme: "blush", art_type: "lamp", sort_order: 2 },
  { eyebrow: "Curated With Care", title: "Hampers packed\nwith heartfelt surprises", subtitle: "Beautifully curated gift boxes for every celebration, delivered nationwide.", cta_text: "Shop Gift Hampers", cta_link: "/shop/hampers", theme: "festive", art_type: "giftbox", sort_order: 3 },
];

export const collections = [
  { slug: "diwali", name: "Diwali Collection", tag_label: "DIWALI", description: "Gifts that light up homes and hearts.", art_type: "dome", theme: "festive", sort_order: 1 },
  { slug: "christmas", name: "Christmas Collection", tag_label: "CHRISTMAS", description: "Spread joy with thoughtful holiday gifts.", art_type: "giftbox", theme: "classic", sort_order: 2 },
  { slug: "valentines", name: "Valentine's Collection", tag_label: "VALENTINE'S", description: "Celebrate love with gifts from the heart.", art_type: "cushion", theme: "rose", sort_order: 3 },
  { slug: "holi", name: "Holi Collection", tag_label: "HOLI", description: "Add colors of happiness to every moment.", art_type: "mug", theme: "festive", sort_order: 4 },
  { slug: "eid", name: "Eid Collection", tag_label: "EID", description: "Meaningful gifts for blessings and togetherness.", art_type: "lamp", theme: "gold", sort_order: 5 },
  { slug: "new-year", name: "New Year Collection", tag_label: "NEW YEAR", description: "Welcome new beginnings with joy and hope.", art_type: "giftbox", theme: "wood", sort_order: 6 },
];
