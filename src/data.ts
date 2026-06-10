import { Product, PortfolioItem, Testimonial, FAQItem } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'All Collections', count: 12 },
  { id: 'clay', name: 'Clay Cookware', count: 3, description: 'Handcrafted natural clay pots ideal for slow-cooking and retaining nutrition.' },
  { id: 'ceramic', name: 'Ceramic Cookware', count: 2, description: 'Elegant, thermal-friendly ceramic cookware and serving bowl collections.' },
  { id: 'steel', name: 'Stainless Steel', count: 2, description: 'Premium, rust-resistant, dynamic tri-ply stainless steel kitchenware.' },
  { id: 'copper', name: 'Copper Vessels', count: 2, description: 'Heritage pure copper containers and jugs for daily wellness benefits.' },
  { id: 'brass', name: 'Traditional Brass', count: 1, description: 'Timeless heavier brass kitchen vessels, crafted for royal Indian menus.' },
  { id: 'castiron', name: 'Cast Iron cookware', count: 1, description: 'Surgical food-safe pre-seasoned cast iron pans for unbeatable heat retention.' },
  { id: 'storage', name: 'Plastic & Organizers', count: 1, description: 'Durable, airtight spice organizers and space-saving pantry canisters.' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-clay-01',
    name: 'Traditional Handcrafted Clay Biryani Pot',
    materialType: 'Natural Earthen Clay',
    category: 'clay',
    description: 'Perfect for cooking authentic Hyderabadi Biryani and slow-cooked curries. Formed by Indian rural artisans and oven-fired with continuous organic heat processing.',
    price: '₹1,249',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    benefits: ['Maintains natural alkaline balance of foods', 'Retains 100% vital moisture and nutrients', 'Enhances authentic earthy flavor profile'],
    features: ['100% Lead-Free & Chemical-Free', 'Eco-friendly sustainable material', 'Generous 3.5 Litre capacity'],
    inStock: true
  },
  {
    id: 'prod-clay-02',
    name: 'Heritage Earthen Curry Handi with Lid',
    materialType: 'Premium Earthen Clay',
    category: 'clay',
    description: 'Wide-mouthed red clay pot designed for aromatic gravies, dal, and authentic fish curries. Easy to handle and slow-circulating heat pattern.',
    price: '₹849',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    benefits: ['Slow cooling keeps food warm for 2 hours', 'Requires 30% less oil during cooking', 'Perfect distribution of spices and heat'],
    features: ['Handcrafted with traditional wheel turning', 'Includes matching baked clay lid', 'Smooth, high-density natural clay finish'],
    inStock: true
  },
  {
    id: 'prod-clay-03',
    name: 'Terracotta Classic Water Jug & Cup Set',
    materialType: 'Oven-baked Terracotta',
    category: 'clay',
    description: 'Traditional cooling jug that keeps your drinking water sweet and naturally chilled without electricity. Beautifully polished exterior with rustic engravings.',
    price: '₹699',
    image: 'https://images.unsplash.com/photo-1628114227095-d47e31535401?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    benefits: ['Naturally cools water via slow evaporation', 'Filters out impurities naturally', 'Infuses wholesome essential minerals'],
    features: ['2.0 Litre jug with matching terracotta tumblers', 'Sturdy premium ergonomic grip handle', 'Dust-proof matching clay lid'],
    inStock: true
  },
  {
    id: 'prod-ceramic-01',
    name: 'Classic Turquoise Ceramic Cooking Casserole',
    materialType: 'Premium Dual-Tone Ceramic',
    category: 'ceramic',
    description: 'Dynamic non-toxic design styled for easy stove-to-table transition. Highly heat-resistant glaze that resists staining and physical scratching.',
    price: '₹2,499',
    image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    benefits: ['Uniform thermal circulation prevents burning', 'Oven safe, microwave safe, and dishwasher safe', 'Vibrant stain-proof exterior glaze'],
    features: ['High-density kiln-fired ceramic', 'Convenient side handles for sturdy support', 'Elegant transparent tempered glass cover'],
    inStock: true
  },
  {
    id: 'prod-ceramic-02',
    name: 'Artisanal Ceramic Serving Bowls (Set of 3)',
    materialType: 'Glossy Stoneware',
    category: 'ceramic',
    description: 'Charming stackable stoneware serving bowls finished in hand-touched matte beige glaze. Complements traditional tables with modern aesthetics.',
    price: '₹1,599',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=800',
    rating: 4.5,
    benefits: ['Maintains serving temperatures longer', 'Easy handwash cleaning, scratch-free base', '100% food-grade leadless construction'],
    features: ['Set of small, medium, and large matching bowls', 'Modern ergonomic ribbed outer walls', 'Scratch-resistant inner glazing'],
    inStock: true
  },
  {
    id: 'prod-steel-01',
    name: 'Premium Tri-Ply Stainless Steel Kadai',
    materialType: 'Tri-Ply Heavy Duty Steel',
    category: 'steel',
    description: 'Designed for high-heat roasting, tempering, and deep frying. Composed of an inner aluminum core layered between high-performance stainless steel.',
    price: '₹2,199',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    benefits: ['Stops local hotspots and prevents food sticking', 'Durable steel guarantees the cookware lasts a lifetime', 'Allows cooking with minimal cooking butter or grease'],
    features: ['Induction-ready multi-gauge bottom', 'Riveted solid stay-cool stainless steel handles', 'Brushed interior with high-gloss mirror exterior finish'],
    inStock: true
  },
  {
    id: 'prod-steel-02',
    name: 'Tri-Ply Stainless Steel Heavy Cooking Pot',
    materialType: '18/10 Stainless Steel',
    category: 'steel',
    description: 'Excellent for preparing stock, rice, boiling vegetables, and heavy simmering. Seamless structural design ensures non-reactive healthy meals.',
    price: '₹1,899',
    image: 'https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    benefits: ['Zero reaction with acidic ingredients like tomato/lemon', 'Highly uniform thermal conductivity', 'Reduces cook times by almost 20%'],
    features: ['Includes snug-fit custom stainless steel lid', 'Includes measuring indicators on inside walls', 'Dishwasher-friendly build'],
    inStock: true
  },
  {
    id: 'prod-copper-01',
    name: 'Royal Sun-Embossed Pure Copper Water Pitcher',
    materialType: '99.9% Pure Copper',
    category: 'copper',
    description: 'Beautifully hammered and embossed royal copper pitcher. Storing water overnight in this vessel promotes wellness benefits according to ancient teachings.',
    price: '₹1,799',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    benefits: ['Infuses water with therapeutic natural copper ions', 'Excellent anti-oxidant and digestive balance properties', 'Acts as a gorgeous cultural centerpiece'],
    features: ['100% pure authentic heavy gauge copper', 'Hand-hammered textured surface finish', 'Anti-drip precision spout structure'],
    inStock: true
  },
  {
    id: 'prod-copper-02',
    name: 'Rustic Copper Cooking Pot with Brass Handles',
    materialType: 'Lined Copper & Polish Brass',
    category: 'copper',
    description: 'An elegant heavy copper vessel coated inside with pure tin (Kalai) for complete food safety. Offers amazing cooking precision and heat control.',
    price: '₹3,499',
    image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    benefits: ['Fastest heat conductor available for pro-level cooking', 'Saves cooking fuel due to instant thermal responsiveness', 'Keeps historical traditional cooking authenticity olive'],
    features: ['Surgically tin-lined inner food space', 'Handcrafted heavy brass side handles', 'Unique heirloom quality designed to last generations'],
    inStock: true
  },
  {
    id: 'prod-brass-01',
    name: 'Traditional Brass Heavy Urli Bowl',
    materialType: 'Authentic Bell Metal Brass',
    category: 'brass',
    description: 'A traditional heavy brass vessel that adds grandeur to your kitchen. Perfect for cooking slow desserts like kheer/payasam or for decorative floral displays.',
    price: '₹2,999',
    image: 'https://images.unsplash.com/photo-1608447714925-599deeb5a682?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    benefits: ['Preserves rich colors of delicacies and halwas', 'Extremely slow heat loss preserves freshness of food', 'A gorgeous wedding heirloom symbol'],
    features: ['Hammered details with solid heavy bottom', 'Flanged flat rims for safe carrying', 'Tarnishing-resistant premium brass coating'],
    inStock: true
  },
  {
    id: 'prod-cast-01',
    name: 'Pre-Seasoned Heavy Cast Iron Skillet',
    materialType: 'Heavy Spheroidal Cast Iron',
    category: 'castiron',
    description: 'Indestructible cast iron pan seasoned with 100% organic vegetable oil. Perfect for frying, baking, searing, grilling, and sauteing.',
    price: '₹1,499',
    image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    benefits: ['Adds essential nutritional dietary iron to your food', 'Naturally non-stick surface without toxic chemical coatings', 'Keeps heat locked in with amazing thermodynamic qualities'],
    features: ['Pre-seasoned and ready to use', 'Double pour-spouts for clean fat drainage', 'Over-engineered heavy helper handle'],
    inStock: true
  },
  {
    id: 'prod-storage-01',
    name: 'Vintage Style Glass-Plastic Modular Jar Set',
    materialType: 'BPA-Free Acrylic-Glass Blend',
    category: 'storage',
    description: 'Keep your spices, pulses, and sugar perfectly dry with our hermetically sealed clear containers. Organized space-saving design with rustic copper-toned caps.',
    price: '₹1,199',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800',
    rating: 4.6,
    benefits: ['Excellent moisture proofing keeps pantry products fresh', 'Stackable design frees up 40% cabinet space', 'High structural transparency for simple ingredient searches'],
    features: ['6-piece jar box with customized labels', '100% food grade heavy silicone airlock seals', 'Eco-friendly and easy-rinse design'],
    inStock: true
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'port-01',
    title: 'Artisanal Clay Pot Kiln Firing',
    category: 'setup',
    subcategory: 'Traditional Crafts',
    image: 'https://images.unsplash.com/photo-1505935428862-770b6f24f629?auto=format&fit=crop&q=80&w=800',
    description: 'Artisans hand-spinning and natural kiln firing of our premium earthenware at rural potteries in Andhra Pradesh.'
  },
  {
    id: 'port-02',
    title: 'Heritage Indian Morning Kitchen',
    category: 'setup',
    subcategory: 'Traditional Kitchen',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
    description: 'A traditional Indian home kitchen showcasing rustic copper, clay pots, and stone grinding utensils working in harmony.'
  },
  {
    id: 'port-03',
    title: 'Cast Iron Tawa Forging',
    category: 'product',
    subcategory: 'Metal Cookware',
    image: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&q=80&w=800',
    description: 'Pure molten iron being molded into thick heavy-duty dosa tawas and kadhais in our authentic metallurgy foundry.'
  },
  {
    id: 'port-04',
    title: 'Modern Cookware Showroom Display',
    category: 'setup',
    subcategory: 'Brand Displays',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800',
    description: 'Our retail flagship display arrangement displaying high-polished tri-ply steel items and cookware sets next to earthy materials.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-01',
    name: 'Anjali Sharma',
    location: 'Hyderabad, Telangana',
    rating: 5,
    review: 'Excellent quality cookware. The clay pots are authentic and beautifully crafted. Highly recommended. They seasoned easily and our dal has never tasted better!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    verifiedPurchase: true
  },
  {
    id: 'test-02',
    name: 'Rajesh Krishnan',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    review: 'The Tri-Ply Stainless Steel Kadai was my best purchase. It heats incredibly evenly, with zero hot spots. It is heavy, thick, and premium looking. Truly professional cookware.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
    verifiedPurchase: true
  },
  {
    id: 'test-03',
    name: 'Priya Patel',
    location: 'Ahmedabad, Gujarat',
    rating: 5,
    review: 'I bought the sun-embossed copper water jug, and the design is absolutely majestic. Outstanding hand craftsmanship, and it has already become a great point of discussion during dinners.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    verifiedPurchase: true
  },
  {
    id: 'test-04',
    name: 'Vikram Aditya',
    location: 'Bangalore, Karnataka',
    rating: 4,
    review: 'Highly durable pre-seasoned cast iron skillet. I use it for making dosas and searing paneer/steaks. Absolute champion product and clean natural flavor!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    verifiedPurchase: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-01',
    question: 'How do I maintain and season clay cookware?',
    answer: 'Before first use, season clay pots: Soak in water for 12-24 hours. Let it dry completely. Then, rub the inside and outside with vegetable oil, fill with starch/rice water or normal water, and simmer on direct low heat for 15-20 minutes. Avoid using dishwashing soap or steel scrubbers; use hot water and a soft brush with baking soda or coconut husk.',
    category: 'maintenance'
  },
  {
    id: 'faq-02',
    question: 'Are ceramic cookware products safe for daily use?',
    answer: 'Yes, our premium ceramic cookware products are 100% safe. They are fired at extremely high temperatures to secure the lead-free glaze, which contains no toxic PFOA, PTFE, heavy metals, or plastic toxic vapors.',
    category: 'safety'
  },
  {
    id: 'faq-03',
    question: 'What are the benefits of copper utensils?',
    answer: 'Ancient wellness recommends storing drinking water in copper vessels overnight (8+ hours) to allow trace copper to dissolve. This helps balance metabolic health, has great natural anti-microbial properties, supports digestion, and helps fight cellular inflammation.',
    category: 'benefits'
  },
  {
    id: 'faq-04',
    question: 'How do I season cast iron cookware?',
    answer: 'Our cast iron products come pre-seasoned with pure organic vegetable oils. To maintain, wash gently with water, dry immediately on the stove over low heat, and apply a thin layer of cooking oil before storing. This builds a permanent, non-stick patina naturally.',
    category: 'maintenance'
  },
  {
    id: 'faq-05',
    question: 'Do you offer home delivery across India?',
    answer: 'Yes, Pasidi Pathralu delivers securely to postal codes nationwide. All fragile items (including clay and ceramic pots) are packaged in triple-layered custom shock-absorption foam and insured cartons for highly secure delivery.',
    category: 'delivery'
  },
  {
    id: 'faq-06',
    question: 'What payment methods are accepted?',
    answer: 'We accept UPI (Google Pay, PhonePe, Paytm), net banking from all major banks, credit cards, debit cards, and local cash-on-delivery in eligible cities.',
    category: 'delivery'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Premium Quality',
    description: 'Carefully selected cookware made from high-grade materials and safe, traditional non-toxic glazes.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Traditional Heritage',
    description: 'Authentic cookware inspired by age-old cooking methods to retain natural flavors and nutrition.',
    icon: 'Crown'
  },
  {
    title: 'Modern Innovation',
    description: 'Products engineered to thrive in contemporary kitchens, with induction-ready options and sleek designs.',
    icon: 'Sparkles'
  },
  {
    title: 'Durable Materials',
    description: 'Heavier gauges, sturdy rivets, and durable clay matrices built to resist physical wear for years.',
    icon: 'Flame'
  },
  {
    title: 'Affordable Pricing',
    description: 'High-quality handcrafted cookware priced fairly to honor craftsmen and bring joy to kitchens.',
    icon: 'BadgePercent'
  },
  {
    title: 'Customer Satisfaction',
    description: 'Trusted by home chefs and traditional hospitality experts all over the country.',
    icon: 'HeartHandshake'
  }
];

export const EXPERTISE = [
  {
    title: 'Traditional Cookware Knowledge',
    description: 'Deep understanding of heritage cooking methodologies and their heat-retaining recipes.',
    percentage: 95
  },
  {
    title: 'Material Science Expertise',
    description: 'In-depth quality validation of clay porosity, correct bell-metal ratios, and food-grade steel.',
    percentage: 98
  },
  {
    title: 'Quality Assurance Standards',
    description: 'Rigorous selection, mechanical testing, and lead-free certifies across all batches.',
    percentage: 100
  },
  {
    title: 'Interactive Customer Guidance',
    description: 'Personal counseling to guide selection of cookware types mapped to individual stove/dietary habits.',
    percentage: 92
  }
];
