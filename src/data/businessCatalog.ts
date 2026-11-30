import { CafeMenuItem, CateringProduct } from '../types/demo';

export const BUSINESS_INFO = {
  name: 'The Wooden Whisk',
  tagline: 'Good Food. Great Coffee. Gather Together.',
  addressLine1: 'Shop 7 & 8, 38–46 Albany Street',
  addressLine2: 'St Leonards, NSW 2065, Australia',
  fullAddress: 'Shop 7 & 8, 38–46 Albany Street, St Leonards, NSW 2065, Australia',
  phoneDisplay: '+61 2 8068 0758',
  phoneLocal: '(02) 8068 0758',
  phoneHref: 'tel:+61280680758',
  email: 'sales@woodenwhisk.com.au',
  emailHref: 'mailto:sales@woodenwhisk.com.au',
  sameDayTextNumber: '0490 363 092',
  sameDayTextHref: 'sms:+61490363092',
  instagramHandle: '@woodenwhisk',
  instagramUrl: 'https://www.instagram.com/woodenwhisk/',
  facebookUrl: 'https://www.facebook.com/thewoodenwhisk',
  coffeeRoaster: 'Single Origin Roasters, Surry Hills',
  timezone: 'Australia/Sydney',
  currency: 'AUD',
  liveMainWebsiteUrl: 'https://www.woodenwhisk.com.au/',
  liveCateringPortalUrl: 'https://catering.woodenwhisk.com.au/',
  liveOrderingAndBookingUrl: 'https://order.woodenwhisk.com.au/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+7+%26+8,+38-46+Albany+Street,+St+Leonards+NSW+2065,+Australia',
  hoursSummary: {
    orderingPortalSnapshot: [
      { days: 'Tuesday – Saturday', hours: '6:00 am – 3:00 pm' },
      { days: 'Sunday', hours: '7:00 am – 3:00 pm' },
      { days: 'Monday', hours: 'Check live portal for current Monday trading' },
    ],
    mainWebsiteSnapshot: [
      { days: 'Monday – Saturday', hours: '6:30 am – 3:00 pm' },
      { days: 'Wednesday – Saturday (Dinner)', hours: '5:30 pm – 9:00 pm' },
      { days: 'Sunday', hours: '7:30 am – 3:00 pm' },
    ],
  },
};

export const GENERATED_IMAGES = {
  heroCafe: '/src/assets/images/hero_wooden_whisk_cafe_1796032771217.jpg',
  brunchSpread: '/src/assets/images/brunch_signature_spread_1796032771731.jpg',
  coffeePour: '/src/assets/images/specialty_coffee_pour_1796032772034.jpg',
  morningTea: '/src/assets/images/catering_morning_tea_spread_1796032772616.jpg',
  grazingPlatter: '/src/assets/images/grazing_platter_showcase_1796032772991.jpg',
  functionsCanapes: '/src/assets/images/functions_evening_canapes_1796032773403.jpg',
  sourdoughBrunch: '/src/assets/images/sourdough_eggs_brunch_1796035395899.jpg',
  wrapsPlatters: '/src/assets/images/corporate_wraps_platters_1796035396183.jpg',
  briocheSweet: '/src/assets/images/brioche_pastry_sweet_1796035396501.jpg',
  cafeInteriorPortrait: '/src/assets/images/cafe_interior_editorial_1796035397415.jpg',
  v3HeroTable: '/src/assets/images/v3_hero_catering_table_1796037839376.jpg',
  v3SignaturePlatter: '/src/assets/images/v3_signature_feast_platter_1796037839080.jpg',
  v3PeachBrunch: '/src/assets/images/v3_peach_story_brunch_1796037839364.jpg',
  v3CanapesBeverages: '/src/assets/images/v3_beverages_canapes_table_1796037840053.jpg',
};

export const CAFE_MENU_ITEMS: CafeMenuItem[] = [
  // Coffee & Seasonal Drinks
  {
    id: 'cafe-tiramisu-affogato',
    name: 'Tiramisu Affogato',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 11.5,
    description:
      'Espresso poured over gelato and mascarpone notes with a classic savoiardi finish. Crafted with Single Origin Roasters beans.',
    dietaryTags: ['Vegetarian'],
    featured: true,
    image: GENERATED_IMAGES.coffeePour,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-iced-mango-matcha',
    name: 'Iced Mango Matcha Cloud',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 9.5,
    description:
      'Ceremonial-style matcha layered over sweet mango puree and cold milk with a silky cloud cap.',
    dietaryTags: ['Vegetarian'],
    featured: true,
    image: GENERATED_IMAGES.brunchSpread,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-mont-blanc',
    name: 'Mont Blanc',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 10.0,
    description:
      'Chilled signature coffee crowned with lightly sweetened cream and aromatic citrus zest.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-iced-coconut-matcha',
    name: 'Iced Coconut Matcha Cloud',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 9.0,
    description:
      'Refreshing coconut base topped with whisked green matcha and cream cloud.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-peachy-minty-tonic',
    name: 'Peachy Minty Tonic Sparkling',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 9.0,
    description:
      'Sparkling tonic infused with stone-fruit peach notes and fresh garden mint.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-spiced-ginger-latte',
    name: 'Large Spiced Ginger Latte',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 6.9,
    description:
      'Warming spiced ginger blend steamed with velvety milk for crisp mornings.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-turmeric-ginger-latte',
    name: 'Large Turmeric Ginger Latte',
    category: 'Coffee & Seasonal Drinks',
    priceAud: 6.9,
    description:
      'Golden turmeric and fresh ginger warmth steamed smooth with milk of choice.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },

  // Seasonal Specials
  {
    id: 'cafe-brisket-benedict',
    name: 'Brisket Benedict',
    category: 'Seasonal Specials',
    priceAud: 26.0,
    description:
      'Slow-braised beef brisket served on toasted sourdough with poached free-range eggs and house hollandaise.',
    dietaryTags: [],
    featured: true,
    image: GENERATED_IMAGES.brunchSpread,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-smoked-salmon-delight',
    name: 'Smoked Salmon Delight',
    category: 'Seasonal Specials',
    priceAud: 25.0,
    description:
      'Tasmanian smoked salmon with poached egg, whipped herb ricotta, capers, lemon and sourdough.',
    dietaryTags: ['GF Available'],
    featured: true,
    image: GENERATED_IMAGES.brunchSpread,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-big-wooden-breaky',
    name: 'Big Wooden Breaky',
    category: 'Seasonal Specials',
    priceAud: 31.0,
    description:
      'Our generous signature breakfast plate with free-range eggs your way, bacon, chorizo, roasted mushrooms, grilled tomato, hash brown and sourdough.',
    dietaryTags: [],
    featured: true,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-tropical-acai',
    name: 'Tropical Acai Bowl',
    category: 'Seasonal Specials',
    priceAud: 22.0,
    description:
      'Organic acai blend topped with seasonal berries, toasted granola, coconut flakes, chia seeds and banana.',
    dietaryTags: ['Vegetarian', 'Vegan', 'GF Available'],
    featured: true,
    image: GENERATED_IMAGES.brunchSpread,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-chilli-scrambled-prawn',
    name: 'Chilli Scrambled Garlic Prawn',
    category: 'Seasonal Specials',
    priceAud: 26.0,
    description:
      'Silky chilli scrambled eggs with sautéed garlic prawns and fresh herbs on toasted sourdough.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-corn-zucchini-fritter',
    name: 'Corn & Zucchini Fritter',
    category: 'Seasonal Specials',
    priceAud: 24.0,
    description:
      'Golden house-made corn and zucchini fritters served with avocado, poached egg and relish.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },

  // Weekend Brunch
  {
    id: 'cafe-eggs-benedict',
    name: 'Eggs Benedict',
    category: 'Weekend Brunch',
    priceAud: 22.0,
    description:
      'Classic poached free-range eggs on toasted artisan bread with warm hollandaise and your choice of leg ham or wilted spinach.',
    dietaryTags: ['Vegetarian Option'],
    featured: true,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-rising-phoenix-benedict',
    name: 'Rising Phoenix Benedict',
    category: 'Weekend Brunch',
    priceAud: 26.0,
    description:
      'Elevated house benedict with crispy hash, poached eggs, charred greens and rich hollandaise.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-brioche-french-toast',
    name: 'Brioche French Toast',
    category: 'Weekend Brunch',
    priceAud: 24.0,
    description:
      'Thick-cut brioche French toast finished with seasonal berries, whipped mascarpone and warm maple.',
    dietaryTags: ['Vegetarian'],
    featured: true,
    image: GENERATED_IMAGES.briocheSweet,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-grilled-atlantic-salmon',
    name: 'Grilled Atlantic Salmon',
    category: 'Weekend Brunch',
    priceAud: 30.0,
    description:
      'Crispy-skin Atlantic salmon fillet served with warm greens, herbs and seasonal grains.',
    dietaryTags: ['Gluten-Free'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-smashing-greens',
    name: 'Smashing Greens',
    category: 'Weekend Brunch',
    priceAud: 23.0,
    description:
      'Vibrant green bowl with avocado, broccolini, edamame, herbs and poached egg.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },

  // Light Brekkie
  {
    id: 'cafe-bircher-muesli',
    name: 'Wooden Whisk Bircher Muesli',
    category: 'Light Brekkie',
    priceAud: 20.0,
    description:
      'House-soaked oats with grated apple, yoghurt, toasted nuts and seasonal fruit.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-classic-smash-avo',
    name: 'Classic Smash Avo',
    category: 'Light Brekkie',
    priceAud: 22.0,
    description:
      'Smashed avocado with crumbled feta, cherry tomatoes, dukkah and lemon on toasted sourdough.',
    dietaryTags: ['Vegetarian'],
    featured: true,
    image: GENERATED_IMAGES.sourdoughBrunch,
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-bacon-egg-roll',
    name: 'Bacon & Eggs Roll',
    category: 'Light Brekkie',
    priceAud: 14.0,
    description:
      'Crispy bacon and fried free-range egg on a warm milk bun with your choice of BBQ or tomato relish.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-ham-cheese-croissant',
    name: 'Ham & Cheese Croissant',
    category: 'Light Brekkie',
    priceAud: 14.0,
    description:
      'Flaky butter croissant toasted golden with leg ham and melted Swiss cheese.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },

  // Sandwiches & Bagels
  {
    id: 'cafe-chicken-avo-sandwich',
    name: 'Chicken Avocado Sandwich',
    category: 'Sandwiches & Bagels',
    priceAud: 19.0,
    description:
      'Poached chicken breast, smashed avocado, semi-dried tomato and wild rocket on artisan bread.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-reuben-sandwich',
    name: 'Our Reuben Sandwich',
    category: 'Sandwiches & Bagels',
    priceAud: 22.0,
    description:
      'New York-style toasted sourdough stacked with corned beef, sauerkraut, Swiss cheese and house dressing.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-haloumi-bacon-bagel',
    name: 'Haloumi Bacon Avo Bagel',
    category: 'Sandwiches & Bagels',
    priceAud: 19.0,
    description:
      'Grilled haloumi, crispy bacon, smashed avocado and relish on a toasted sesame bagel.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-smoked-salmon-bagel',
    name: 'Smoked Salmon Bagel',
    category: 'Sandwiches & Bagels',
    priceAud: 19.0,
    description:
      'Smoked salmon with cream cheese, capers, Spanish onion and fresh dill on a toasted bagel.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },

  // Burgers & Wraps
  {
    id: 'cafe-ww-cheeseburger',
    name: 'W.W. Cheese Burger',
    category: 'Burgers & Wraps',
    priceAud: 24.0,
    description:
      'Juicy grilled beef pattie with cheddar, pickles, house burger sauce and chips.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-southern-fried-chicken',
    name: 'Southern Fried Chicken Burger',
    category: 'Burgers & Wraps',
    priceAud: 24.0,
    description:
      'Crispy buttermilk fried chicken with slaw, pickles and chipotle mayo on a toasted brioche bun.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-classic-blat',
    name: 'Classic B.L.A.T',
    category: 'Burgers & Wraps',
    priceAud: 19.0,
    description:
      'Crispy bacon, cos lettuce, ripe tomato, smashed avocado and aioli on toasted bread.',
    dietaryTags: [],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },

  // Sides
  {
    id: 'cafe-side-hash-brown',
    name: 'Hash Brown',
    category: 'Sides',
    priceAud: 4.5,
    description: 'Golden crisp potato hash brown.',
    dietaryTags: ['Vegetarian'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-side-halloumi',
    name: 'Grilled Halloumi',
    category: 'Sides',
    priceAud: 6.5,
    description: 'Pan-seared Cypriot halloumi.',
    dietaryTags: ['Vegetarian', 'Gluten-Free'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
  {
    id: 'cafe-side-smoked-salmon',
    name: 'Smoked Salmon Side',
    category: 'Sides',
    priceAud: 8.0,
    description: 'Extra portion of Tasmanian smoked salmon.',
    dietaryTags: ['Gluten-Free'],
    priceSourceNote: 'Snapshot from order.woodenwhisk.com.au',
  },
];

export const CATERING_PRODUCTS: CateringProduct[] = [
  // Morning Tea Savoury
  {
    id: 'cat-mt-mixed-savoury',
    name: 'Assorted Morning Tea Mixed Savoury',
    category: 'Morning Tea Savoury',
    unitPriceAud: 8.5,
    unitLabel: 'per person',
    minQuantity: 6,
    description:
      'Curated assortment of bite-sized savoury morning tea favourites including mini frittatas, savoury pastries and sliders. Minimum 6 guests.',
    dietaryTags: ['Vegetarian Options Available'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.morningTea,
  },
  {
    id: 'cat-mini-croissants',
    name: 'Mini Croissants',
    category: 'Morning Tea Savoury',
    unitPriceAud: 3.5,
    unitLabel: 'per piece',
    minQuantity: 6,
    description:
      'Flaky baked butter mini croissants served warm or ready for table service.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.morningTea,
  },
  {
    id: 'cat-mini-bagels',
    name: 'Mini Bagels',
    category: 'Morning Tea Savoury',
    unitPriceAud: 3.5,
    unitLabel: 'per piece',
    minQuantity: 6,
    description:
      'Artisan mini bagels with assorted café fillings suitable for morning briefings.',
    dietaryTags: ['Vegetarian Options Available'],
    isVerifiedPrice: true,
  },
  {
    id: 'cat-mini-quiche',
    name: 'Mini Quiche',
    category: 'Morning Tea Savoury',
    unitPriceAud: 4.4,
    unitLabel: 'per piece',
    minQuantity: 6,
    description:
      'Crisp shortcrust mini quiches in seasonal savoury and vegetarian combinations.',
    dietaryTags: ['Vegetarian Options Available'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.morningTea,
  },

  // Morning Tea Sweet
  {
    id: 'cat-banana-bread',
    name: 'Banana Bread',
    category: 'Morning Tea Sweet',
    unitPriceAud: 6.0,
    unitLabel: 'per slice',
    minQuantity: 4,
    description:
      'House-style banana bread sliced generously for team morning teas and coffee tables.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.briocheSweet,
  },
  {
    id: 'cat-yoghurt-granola',
    name: 'Mini Yoghurt & Granola Cups',
    category: 'Morning Tea Sweet',
    unitPriceAud: 4.5,
    unitLabel: 'per cup',
    minQuantity: 6,
    description:
      'Individual layered Greek yoghurt pots with toasted house granola and seasonal berries.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.morningTea,
  },
  {
    id: 'cat-mt-mixed-sweet',
    name: 'Assorted Morning Tea Mixed Sweet',
    category: 'Morning Tea Sweet',
    unitPriceAud: 8.5,
    unitLabel: 'per person',
    minQuantity: 6,
    description:
      'Balanced platter of mini pastries, muffins and sweet bites prepared for office gatherings.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.briocheSweet,
  },

  // Assorted Wraps
  {
    id: 'cat-wrap-chicken-avo',
    name: 'Chicken & Avocado Wrap',
    category: 'Assorted Wraps',
    unitPriceAud: 14.5,
    unitLabel: 'per wrap (halved)',
    minQuantity: 10,
    multipleOf: 10,
    description:
      'Poached chicken, smashed avocado, crisp greens and house dressing in soft tortilla wraps.',
    dietaryTags: [],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.wrapsPlatters,
  },
  {
    id: 'cat-wrap-veg-roast',
    name: 'Roasted Veggies, Fetta & Sun-Dried Tomato Wrap',
    category: 'Assorted Wraps',
    unitPriceAud: 14.5,
    unitLabel: 'per wrap (halved)',
    minQuantity: 10,
    multipleOf: 10,
    description:
      'Char-grilled seasonal vegetables with crumbled feta, spinach and sun-dried tomato.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
  },
  {
    id: 'cat-wrap-smoked-salmon',
    name: 'Smoked Salmon, Cream Cheese & Capers Wrap',
    category: 'Assorted Wraps',
    unitPriceAud: 14.5,
    unitLabel: 'per wrap (halved)',
    minQuantity: 10,
    multipleOf: 10,
    description:
      'Tasmanian smoked salmon with whipped cream cheese, capers, Spanish onion and rocket.',
    dietaryTags: [],
    isVerifiedPrice: true,
  },

  // Assorted Sandwiches
  {
    id: 'cat-sand-chicken-avo',
    name: 'Chicken, Avocado & Rocket Sandwich',
    category: 'Assorted Sandwiches',
    unitPriceAud: 13.5,
    unitLabel: 'per sandwich (quartered)',
    minQuantity: 10,
    multipleOf: 10,
    description:
      'Freshly cut point sandwiches with seasoned chicken, avocado, semi-dried tomato and rocket.',
    dietaryTags: [],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.wrapsPlatters,
  },
  {
    id: 'cat-sand-egg-chive',
    name: 'Egg, Lettuce, Chives & Mayo Sandwich',
    category: 'Assorted Sandwiches',
    unitPriceAud: 13.5,
    unitLabel: 'per sandwich (quartered)',
    minQuantity: 10,
    multipleOf: 10,
    description:
      'Classic creamy free-range egg salad with fresh chives and crisp cos lettuce.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
  },
  {
    id: 'cat-sand-pumpkin-haloumi',
    name: 'Roasted Pumpkin, Haloumi & Pesto Sandwich',
    category: 'Assorted Sandwiches',
    unitPriceAud: 13.5,
    unitLabel: 'per sandwich (quartered)',
    minQuantity: 10,
    multipleOf: 10,
    description:
      'Sweet roasted pumpkin with grilled haloumi, baby spinach and basil pesto.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
  },

  // Grazing Platters
  {
    id: 'cat-grazing-medium',
    name: 'Grazing Platter — Medium (5–8 people)',
    category: 'Grazing Platters',
    unitPriceAud: 79.0,
    unitLabel: 'per platter',
    minQuantity: 1,
    description:
      'Abundant oak-inspired grazing selection of artisan cheeses, cured meats, seasonal fruits, dips, olives and sourdough crackers.',
    dietaryTags: ['Vegetarian Option on Request'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.grazingPlatter,
  },

  // Canapés
  {
    id: 'cat-mini-sausage-rolls',
    name: 'Mini Sausage Rolls',
    category: 'Canapés',
    unitPriceAud: 2.9,
    unitLabel: 'per piece',
    minQuantity: 10,
    description:
      'Flaky golden pastry sausage rolls baked fresh with classic herb seasoning.',
    dietaryTags: [],
    isVerifiedPrice: true,
  },
  {
    id: 'cat-veg-arancini',
    name: 'Vegetarian Arancini Ball',
    category: 'Canapés',
    unitPriceAud: 2.9,
    unitLabel: 'per piece',
    minQuantity: 10,
    description:
      'Crisp risotto arancini balls filled with herbs and cheese, ideal for vegetarian guests.',
    dietaryTags: ['Vegetarian'],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.grazingPlatter,
  },

  // Sliders
  {
    id: 'cat-chicken-slider',
    name: 'Grilled Chicken Slider',
    category: 'Sliders',
    unitPriceAud: 6.9,
    unitLabel: 'per slider',
    minQuantity: 6,
    description:
      'Warm brioche slider filled with tender grilled chicken, slaw and house aioli.',
    dietaryTags: [],
    isVerifiedPrice: true,
    image: GENERATED_IMAGES.functionsCanapes,
  },

  // Drinks (demo estimates clearly marked where exact catering-portal price varies by size)
  {
    id: 'cat-drinks-coffee-carafe',
    name: 'Single Origin Coffee Dispenser (Serves ~10)',
    category: 'Drinks',
    unitPriceAud: 48.0,
    unitLabel: 'per dispenser (demo estimate)',
    minQuantity: 1,
    description:
      'Batch-brewed Single Origin Roasters coffee with cups, lids, milk alternatives and stirrers. Marked as demo estimate pending exact beverage selection.',
    dietaryTags: ['Vegan Milk Available'],
    isVerifiedPrice: false,
    image: GENERATED_IMAGES.coffeePour,
  },
  {
    id: 'cat-drinks-juice-bottles',
    name: 'Assorted Cold-Pressed Juices (Individual)',
    category: 'Drinks',
    unitPriceAud: 5.5,
    unitLabel: 'per bottle (demo estimate)',
    minQuantity: 6,
    description:
      'Chilled seasonal juices suited to morning teas and boardroom lunches. Indicative demo estimate.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    isVerifiedPrice: false,
  },

  // Catering Accessories
  {
    id: 'cat-acc-eco-pack',
    name: 'Eco Napkins, Plates & Cutlery Pack (Per 10 Guests)',
    category: 'Catering Accessories',
    unitPriceAud: 12.0,
    unitLabel: 'per pack of 10 (demo estimate)',
    minQuantity: 1,
    description:
      'Compostable napkins, serving tongs and plates sized for effortless office setup. Indicative demo estimate.',
    dietaryTags: [],
    isVerifiedPrice: false,
  },
];

export const CATERING_CATEGORIES: CateringProduct['category'][] = [
  'Morning Tea Savoury',
  'Morning Tea Sweet',
  'Assorted Wraps',
  'Assorted Sandwiches',
  'Grazing Platters',
  'Canapés',
  'Sliders',
  'Drinks',
  'Catering Accessories',
];
