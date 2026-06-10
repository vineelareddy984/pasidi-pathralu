import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Phone, 
  Sparkles, 
  ShieldCheck, 
  Crown, 
  Flame, 
  HeartHandshake, 
  MapPin, 
  Mail, 
  Clock, 
  Star, 
  HelpCircle, 
  Check, 
  X, 
  Filter, 
  ChevronDown, 
  ArrowUp, 
  ChevronRight,
  ChevronLeft,
  Menu,
  MessageSquare,
  Award,
  Zap,
  ThumbsUp,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES, WHY_CHOOSE_US, TESTIMONIALS, FAQS, EXPERTISE, PORTFOLIO } from './data';
import { Product, PortfolioItem, ContactInquiry } from './types';

export default function App() {
  // Navigation & UI States
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  
  // Testimonial slide index
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // FAQ expanded state
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>('faq-01');

  // Interactive forms state
  const [contactData, setContactData] = useState<ContactInquiry>({
    fullName: '',
    phone: '',
    email: '',
    productInquiry: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  // Portfolio local filter state
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'product' | 'setup'>('all');

  // Back to top visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // References for smooth scrolling
  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Scroll listener for back to top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter products based on search query and active category
  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.materialType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleScrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    setMobileMenuOpen(false);
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    setActiveCategory(categoryId);
    setCategoryDropdownOpen(false);
    handleScrollTo(productsRef);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleScrollTo(productsRef);
  };

  const selectProductForInquiry = (product: Product) => {
    setContactData(prev => ({
      ...prev,
      productInquiry: `${product.name} (${product.materialType})`
    }));
    setSelectedProduct(null); // Close detail modal
    setTimeout(() => {
      handleScrollTo(contactRef);
    }, 300);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API storage / receipt
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactData({
        fullName: '',
        phone: '',
        email: '',
        productInquiry: '',
        message: ''
      });
    }, 5000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setTimeout(() => {
        setNewsletterSubscribed(false);
        setNewsletterEmail('');
      }, 5000);
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Pre-fill search when clicking prompt examples
  const handleKeywordSearch = (term: string) => {
    setSearchQuery(term);
    handleScrollTo(productsRef);
  };

  return (
    <div id="pasidi-pathralu-root" className="min-h-screen flex flex-col font-sans selection:bg-brand-maroon selection:text-white bg-brand-cream relative">
      
      {/* HEADER & STICKY NAVIGATION */}
      <header id="main-header" className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-md border-b border-brand-beige/40 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Brand Design */}
            <div 
              id="header-logo-container" 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => handleScrollTo(homeRef)}
            >
              <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-brand-maroon text-brand-gold shadow-md overflow-hidden group-hover:scale-105 transition-transform duration-300">
                <Crown className="w-6 h-6 z-10" />
                <div className="absolute inset-0 bg-gradient-radial from-brand-terracotta/40 to-transparent opacity-50 group-hover:opacity-80" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl md:text-2xl text-brand-maroon tracking-wider group-hover:text-brand-terracotta transition-colors">
                  PASIDI PATHRALU
                </span>
                <span className="text-[10px] font-mono tracking-widest text-brand-terracotta -mt-1 font-semibold uppercase">
                  Tradition in Every Kitchen
                </span>
              </div>
            </div>

            {/* Desktop Center Navigation Menus */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-6">
              <button onClick={() => handleScrollTo(homeRef)} className="font-medium text-charcoal/90 hover:text-brand-maroon transition-colors text-sm py-2">Home</button>
              <button onClick={() => handleScrollTo(aboutRef)} className="font-medium text-charcoal/90 hover:text-brand-maroon transition-colors text-sm py-2">About Us</button>
              
              {/* Custom categories dropdown within desktop nav */}
              <div className="relative">
                <button 
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                  onBlur={() => setTimeout(() => setCategoryDropdownOpen(false), 200)}
                  className="font-medium text-charcoal/90 hover:text-brand-maroon transition-colors text-sm py-2 flex items-center gap-1 focus:outline-none"
                >
                  Products <ChevronDown className={`w-3.5 h-3.5 transition-transform ${categoryDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {categoryDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-56 rounded-xl bg-white border border-brand-beige/50 shadow-xl overflow-hidden py-2"
                    >
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleCategorySelect(cat.id)}
                          className="w-full text-left px-4 py-2 text-sm text-charcoal hover:bg-brand-beige/20 hover:text-brand-maroon transition-colors flex justify-between items-center"
                        >
                          <span>{cat.name}</span>
                          <span className="text-xs bg-brand-cream text-brand-terracotta px-1.5 py-0.5 rounded font-mono font-medium">{cat.count}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button onClick={() => handleScrollTo(portfolioRef)} className="font-medium text-charcoal/90 hover:text-brand-maroon transition-colors text-sm py-2">Portfolio</button>
              <button onClick={() => handleScrollTo(testimonialsRef)} className="font-medium text-charcoal/90 hover:text-brand-maroon transition-colors text-sm py-2">Testimonials</button>
              <button onClick={() => handleScrollTo(contactRef)} className="font-medium text-charcoal/90 hover:text-brand-maroon transition-colors text-sm py-2">Contact</button>
            </nav>

            {/* Live Search and Quick CTA Actions */}
            <div className="hidden md:flex items-center gap-4">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 250)}
                  placeholder="Search cookware..." 
                  className={`pl-10 pr-4 py-2 rounded-full border text-sm transition-all duration-300 bg-white ${searchFocused ? 'w-64 border-brand-maroon shadow-md ring-1 ring-brand-maroon' : 'w-48 border-brand-beige/60 focus:outline-none'}`}
                />
                <Search className="w-4 h-4 text-brand-maroon/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                
                {/* Micro Live Search Dropdown */}
                {searchQuery && searchFocused && (
                  <div className="absolute right-0 mt-2 w-72 bg-white border border-brand-beige/50 rounded-xl shadow-xl p-3 z-50">
                    <p className="text-xs font-mono text-brand-terracotta font-semibold uppercase tracking-wider mb-2">Live Cookware Results ({filteredProducts.length})</p>
                    <div className="max-h-52 overflow-y-auto space-y-2">
                      {filteredProducts.slice(0, 4).map(prod => (
                        <div 
                          key={prod.id} 
                          onClick={() => setSelectedProduct(prod)}
                          className="flex items-center gap-2 p-1.5 hover:bg-brand-cream rounded-lg cursor-pointer transition-colors"
                        >
                          <img src={prod.image} alt={prod.name} className="w-10 h-10 object-cover rounded" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-charcoal truncate">{prod.name}</h4>
                            <p className="text-[10px] text-brand-maroon font-semibold">{prod.materialType} • {prod.price}</p>
                          </div>
                        </div>
                      ))}
                      {filteredProducts.length === 0 && (
                        <p className="text-xs text-paragraph py-2 text-center">No catalog matches found.</p>
                      )}
                    </div>
                    {filteredProducts.length > 4 && (
                      <button 
                        onClick={() => handleScrollTo(productsRef)}
                        className="w-full text-center text-xs mt-2 text-brand-terracotta font-semibold hover:underline"
                      >
                        View all {filteredProducts.length} items
                      </button>
                    )}
                  </div>
                )}
              </form>

              {/* Action Buttons */}
              <a 
                href="tel:+919876543210" 
                id="header-call-btn"
                className="flex items-center gap-1.5 bg-transparent border border-brand-maroon hover:bg-brand-maroon/5 text-brand-maroon font-semibold px-4 py-2 rounded-full text-xs transition-all duration-200"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>

              <a 
                href="https://wa.me/919876543210?text=Hello%20Pasidi%20Pathralu,%20I%20am%20interested%20in%20your%20cookware%20collection." 
                target="_blank" 
                rel="noreferrer"
                id="header-whatsapp-btn"
                className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold px-4 py-2 rounded-full text-xs shadow-sm shadow-[#25D366]/20 transition-all duration-200"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile hamburger menu toggle */}
            <div className="flex lg:hidden items-center gap-3">
              <a 
                href="tel:+919876543210" 
                className="p-2.5 rounded-full bg-brand-maroon/10 text-brand-maroon md:hidden"
                aria-label="Call Now"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                className="p-2 rounded-lg bg-brand-maroon text-brand-gold focus:outline-none"
                aria-label="Toggle Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-brand-beige/50 z-30"
            >
              <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col">
                <div className="relative mb-2">
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search premium kitchenware..." 
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-beige/70 text-sm bg-brand-cream/40 focus:outline-none"
                  />
                  <Search className="w-4 h-4 text-brand-maroon/60 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <div className="grid grid-cols-2 gap-2 pb-2">
                  <button onClick={() => { handleCategorySelect('clay'); setMobileMenuOpen(false); }} className="p-2 text-xs bg-brand-cream rounded-lg text-brand-maroon font-semibold border border-brand-beige/40">Clay Pots</button>
                  <button onClick={() => { handleCategorySelect('copper'); setMobileMenuOpen(false); }} className="p-2 text-xs bg-brand-cream rounded-lg text-brand-maroon font-semibold border border-brand-beige/40">Copperware</button>
                  <button onClick={() => { handleCategorySelect('steel'); setMobileMenuOpen(false); }} className="p-2 text-xs bg-brand-cream rounded-lg text-brand-maroon font-semibold border border-brand-beige/40">Tri-Ply Steel</button>
                  <button onClick={() => { handleCategorySelect('castiron'); setMobileMenuOpen(false); }} className="p-2 text-xs bg-brand-cream rounded-lg text-brand-maroon font-semibold border border-brand-beige/40">Cast Iron</button>
                </div>

                <hr className="border-brand-beige/30" />

                <button onClick={() => handleScrollTo(homeRef)} className="text-left font-serif py-1.5 text-base text-charcoal font-semibold hover:text-brand-maroon">Home</button>
                <button onClick={() => handleScrollTo(aboutRef)} className="text-left font-serif py-1.5 text-base text-charcoal font-semibold hover:text-brand-maroon">About Pasidi Pathralu</button>
                <button onClick={() => handleScrollTo(productsRef)} className="text-left font-serif py-1.5 text-base text-charcoal font-semibold hover:text-brand-maroon">Explore Cookware</button>
                <button onClick={() => handleScrollTo(portfolioRef)} className="text-left font-serif py-1.5 text-base text-charcoal font-semibold hover:text-brand-maroon">Portfolio Gallery</button>
                <button onClick={() => handleScrollTo(testimonialsRef)} className="text-left font-serif py-1.5 text-base text-charcoal font-semibold hover:text-brand-maroon">Testimonials</button>
                <button onClick={() => handleScrollTo(contactRef)} className="text-left font-serif py-1.5 text-base text-charcoal font-semibold hover:text-brand-maroon">Contact & Map</button>

                <div className="pt-4 flex items-center gap-3">
                  <a 
                    href="tel:+919876543210" 
                    className="flex-1 flex items-center justify-center gap-2 bg-brand-maroon text-white font-bold py-3 rounded-xl text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Store</span>
                  </a>
                  <a 
                    href="https://wa.me/919876543210?text=Hello%20Pasidi%20Pathralu..." 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-xl text-sm shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section 
        ref={homeRef} 
        id="hero-section" 
        className="relative min-h-[85vh] flex items-center bg-gradient-to-b from-brand-beige/35 via-brand-cream to-white overflow-hidden py-16"
      >
        {/* Subtle decorative background textures */}
        <div className="absolute top-1/4 right-[5%] w-96 h-96 rounded-full bg-brand-maroon/5 blur-3xl z-0" />
        <div className="absolute bottom-1/4 left-[5%] w-80 h-80 rounded-full bg-brand-gold/5 blur-3xl z-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content Columns */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 self-center lg:self-start bg-brand-maroon/10 text-brand-maroon px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase">
                <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
                <span>100% Authentic Indian Heritage Cookware</span>
              </div>
              
              <h1 id="hero-main-title" className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-maroon font-bold leading-tight tracking-tight">
                Bringing <span className="text-brand-terracotta italic font-normal">Tradition</span> and <span className="text-brand-gold">Quality</span> to Every Kitchen
              </h1>
              
              <p className="text-paragraph text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed text-gray-700">
                Explore premium cookware collections ranging from traditional clay pots to modern kitchen essentials designed for durability, style, and healthy cooking. Hand-selected for chemical-free meals.
              </p>

              {/* Dynamic tag keywords for interactive search */}
              <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-2 text-xs">
                <span className="text-gray-500 py-1">Popular searches:</span>
                {['Clay Pots', 'Copper Water Jug', 'Cast Iron Skillet', 'Brass Handi'].map((term) => (
                  <button 
                    key={term}
                    onClick={() => handleKeywordSearch(term)}
                    className="bg-white hover:bg-brand-maroon hover:text-white transition-colors duration-200 border border-brand-beige/50 text-brand-maroon px-2.5 py-1 rounded-full font-medium shadow-2xs"
                  >
                    #{term}
                  </button>
                ))}
              </div>

              {/* Action Trigger Row */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button 
                  onClick={() => handleScrollTo(productsRef)}
                  id="hero-shop-collection-cta"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon/95 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-brand-maroon/20 hover:shadow-brand-maroon/30 transition-all duration-300 group cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5 text-brand-gold group-hover:translate-x-0.5 transition-transform" />
                  <span>Shop Collection</span>
                </button>

                <button 
                  onClick={() => handleScrollTo(aboutRef)}
                  id="hero-about-cta"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-brand-beige/25 text-brand-maroon border border-brand-maroon/30 font-bold px-8 py-4 rounded-xl shadow-2xs transition-all duration-300 cursor-pointer"
                >
                  <span>Our Heritage Story</span>
                </button>
              </div>

              {/* Mini trust counters */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-brand-beige/40 max-w-lg mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <h3 className="font-serif font-bold text-2xl text-brand-maroon">15k+</h3>
                  <p className="text-[11px] font-mono text-gray-500 uppercase tracking-wider font-semibold">Happy Kitchens</p>
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="font-serif font-bold text-2xl text-brand-maroon">100%</h3>
                  <p className="text-[11px] font-mono text-gray-500 uppercase tracking-wider font-semibold">Safe Materials</p>
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="font-serif font-bold text-2xl text-brand-maroon">250+</h3>
                  <p className="text-[11px] font-mono text-gray-500 uppercase tracking-wider font-semibold">Artisan Families</p>
                </div>
              </div>

            </div>

            {/* Hero Right Visual Column */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              
              {/* Complex bento grid look for premium authentic cookware photography */}
              <div className="relative w-full max-w-md aspect-square md:aspect-4/3 lg:aspect-square flex items-center justify-center">
                <div className="absolute inset-0 bg-brand-beige/20 rounded-3xl rotate-3 scale-95 shadow-2xs" />
                <div className="absolute inset-0 bg-brand-terracotta/5 rounded-3xl -rotate-2 scale-98" />
                
                {/* Main Hero Mosaic Artwork */}
                <div className="relative w-full h-full bg-white rounded-2xl shadow-xl overflow-hidden border border-brand-beige/40 p-4 grid grid-cols-2 grid-rows-2 gap-3 z-10">
                  <div className="relative overflow-hidden rounded-xl bg-brand-cream">
                    <img 
                      src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=400" 
                      alt="Traditional Red Clay Cooking Pot" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute bottom-2 left-2 bg-brand-maroon/90 text-white text-[9px] font-mono font-medium px-2 py-0.5 rounded uppercase">Earthen Clay</span>
                  </div>

                  <div className="relative overflow-hidden rounded-xl bg-brand-cream">
                    <img 
                      src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=400" 
                      alt="Polished Vintage Copperware" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute bottom-2 left-2 bg-brand-maroon/90 text-white text-[9px] font-mono font-medium px-2 py-0.5 rounded uppercase">Pure Copper</span>
                  </div>

                  <div className="relative overflow-hidden rounded-xl bg-brand-cream">
                    <img 
                      src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=400" 
                      alt="Modern Healthy Ceramic Dutch Oven" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute bottom-2 left-2 bg-brand-maroon/90 text-white text-[9px] font-mono font-medium px-2 py-0.5 rounded uppercase">Ceramic</span>
                  </div>

                  <div className="relative overflow-hidden rounded-xl bg-brand-cream">
                    <img 
                      src="https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&q=80&w=400" 
                      alt="Solid Pre-seasoned Cast Iron Pan" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    />
                    <span className="absolute bottom-2 left-2 bg-brand-maroon/90 text-white text-[9px] font-mono font-medium px-2 py-0.5 rounded uppercase">Cast Iron</span>
                  </div>
                </div>

                {/* Overlaid highlight badge with traditional gold accents */}
                <div className="absolute -bottom-4 -left-4 bg-brand-gold text-brand-maroon shadow-lg rounded-2xl p-4 flex items-center gap-3 z-20 border border-white max-w-xs animate-bounce" style={{animationDuration: '6s'}}>
                  <div className="w-10 h-10 rounded-full bg-brand-maroon/15 flex items-center justify-center text-brand-maroon">
                    <Award className="w-5 h-5 text-brand-maroon" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase font-mono tracking-wider">Certified Safe</h4>
                    <p className="text-[10px] opacity-90 leading-tight">100% lead, toxin & chemical free guaranteed.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US FEATURE CARDS */}
      <section id="why-choose-us" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-mono font-bold tracking-wider text-brand-terracotta mb-2">Designed for Wellness</h2>
            <h3 className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon leading-tight">
              Why Home Chefs Trust Pasidi Pathralu
            </h3>
            <p className="text-gray-600 mt-4">
              We stand apart in our commitment to pure materials, meticulous artisan sourcing, and cooking resilience that bridges ancient wisdom with modern kitchens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((item, index) => {
              // Icon selector mapper
              const renderIcon = (name: string) => {
                switch(name) {
                  case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
                  case 'Crown': return <Crown className="w-6 h-6" />;
                  case 'Sparkles': return <Sparkles className="w-6 h-6" />;
                  case 'Flame': return <Flame className="w-6 h-6" />;
                  case 'HeartHandshake': return <HeartHandshake className="w-6 h-6" />;
                  default: return <Award className="w-6 h-6" />;
                }
              };

              return (
                <div 
                  key={index} 
                  id={`why-choose-us-card-${index}`}
                  className="group relative bg-brand-cream/30 hover:bg-white rounded-2xl p-8 border border-brand-beige/40 hover:border-brand-maroon/20 hover:shadow-xl transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-maroon/5 rounded-bl-full rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <div className="w-12 h-12 rounded-xl bg-brand-maroon/5 text-brand-maroon flex items-center justify-center mb-6 group-hover:bg-brand-maroon group-hover:text-white transition-colors duration-300 shadow-2xs">
                    {renderIcon(item.icon)}
                  </div>
                  
                  <h4 className="font-serif font-bold text-xl text-brand-maroon mb-2 group-hover:text-brand-terracotta transition-colors">
                    {item.title}
                  </h4>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section ref={aboutRef} id="about-section" className="py-20 bg-brand-cream/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* About left Column (Visually rich traditional kitchen setup) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden aspect-square sm:aspect-4/3 lg:aspect-square shadow-xl border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800" 
                  alt="Traditional Indian Cookware Setup" 
                  className="w-full h-full object-cover" 
                />
                
                {/* Beautiful dark/light traditional texture overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                  <p className="font-mono text-brand-gold text-xs tracking-widest font-semibold uppercase">Vintage Heritage</p>
                  <h4 className="font-serif text-xl font-bold mt-1">Preserving Cooking Resiliency</h4>
                  <p className="text-xs opacity-95 text-white/95 mt-1">Every cookware order is seasoned using traditional starches by local artisans under hygienic checks.</p>
                </div>
              </div>

              {/* Decorative side photo block offset */}
              <div className="hidden sm:block absolute -bottom-8 -right-8 w-44 h-44 rounded-xl overflow-hidden border-4 border-white shadow-lg bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1522036040044-14256e86241d?auto=format&fit=crop&q=80&w=300" 
                  alt="Metal brass vessel details" 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>

            {/* About right Column (Descriptive Brand Pitch) */}
            <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-terracotta bg-brand-terracotta/10 px-3.5 py-1 rounded-full self-start">
                Our Story & Vision
              </span>
              <h2 id="about-title" className="font-serif text-3xl sm:text-4xl text-brand-maroon font-bold leading-tight">
                About Pasidi Pathralu – Cookware Born From Traditions
              </h2>
              
              <div className="space-y-4 text-gray-700 text-sm leading-relaxed sm:text-base">
                <p>
                  Pasidi Pathralu is dedicated to preserving the tradition of quality cooking while embracing modern kitchen needs. We offer carefully selected cookware collections crafted from premium materials, ensuring durability, functionality, and aesthetic appeal.
                </p>
                <p>
                  Our products help families discover healthy and incredibly rich-tasting meals using cookware that combines heritage, craftsmanship, and modern innovation. We partner directly with award-winning local potter networks and foundry craftsmen across rural hearts of India.
                </p>
              </div>

              {/* Core Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex items-start gap-2.5">
                  <div className="text-brand-terracotta mt-1"><Check className="w-5 h-5 stroke-[3]" /></div>
                  <div>
                    <h4 className="font-bold font-serif text-charcoal">Artisanal Wheel Sourcing</h4>
                    <p className="text-xs text-gray-500">Every single clay pot is hand-molded and fired under organic wood logs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="text-brand-terracotta mt-1"><Check className="w-5 h-5 stroke-[3]" /></div>
                  <div>
                    <h4 className="font-bold font-serif text-charcoal">Triple Checked Metallurgy</h4>
                    <p className="text-xs text-gray-500">Heavy-gauge metals with medical-standard tin plating (Kalai) coatings.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="text-brand-terracotta mt-1"><Check className="w-5 h-5 stroke-[3]" /></div>
                  <div>
                    <h4 className="font-bold font-serif text-charcoal">Zero Toxic Polymers</h4>
                    <p className="text-xs text-gray-500">Absolutely no Teflon, PFOA, or dangerous microplastic sealers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="text-brand-terracotta mt-1"><Check className="w-5 h-5 stroke-[3]" /></div>
                  <div>
                    <h4 className="font-bold font-serif text-charcoal">Lifetime Design Craft</h4>
                    <p className="text-xs text-gray-500">Thick rivets and robust thermal matrices built to withstand generational use.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 text-left">
                <button 
                  onClick={() => handleScrollTo(contactRef)} 
                  className="w-full sm:w-auto bg-brand-maroon hover:bg-brand-maroon/95 text-white font-bold px-6 py-3 rounded-lg text-sm transition-colors cursor-pointer"
                >
                  Contact Our Sourcing Sages
                </button>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-gray-500">Need material advising? Click to call: </p>
                  <a href="tel:+919876543210" className="text-xs text-brand-terracotta font-serif font-bold hover:underline">+91 98765 43210</a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES SECTION */}
      <section id="product-categories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-mono font-bold tracking-wider text-brand-terracotta mb-2">Our Material Universes</h2>
            <h3 className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon">Browse By Cookware Categories</h3>
            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              Each cookware material brings special cooking physics, flavors, and energetic benefits to your home. Touch a category to filter products instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.filter(cat => cat.id !== 'all').map((cat, index) => {
              // Custom category representations
              const categoryImages: {[key: string]: string} = {
                clay: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=400',
                ceramic: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=400',
                steel: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=400',
                copper: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=400',
                brass: 'https://images.unsplash.com/photo-1608447714925-599deeb5a682?auto=format&fit=crop&q=80&w=400',
                castiron: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&q=80&w=400',
                storage: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400'
              };

              return (
                <div 
                  key={cat.id} 
                  id={`category-card-${cat.id}`}
                  onClick={() => handleCategorySelect(cat.id)}
                  className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-brand-beige/40 cursor-pointer transition-all duration-300"
                >
                  <img 
                    src={categoryImages[cat.id]} 
                    alt={cat.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon/95 via-brand-maroon/50 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Category content mapping */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white text-left">
                    <span className="font-mono text-brand-gold text-[10px] uppercase tracking-widest font-bold">Category {index + 1}</span>
                    <h4 className="font-serif text-xl font-bold mt-1 text-white group-hover:text-brand-gold transition-colors">{cat.name}</h4>
                    <p className="text-xs text-white/80 line-clamp-2 mt-1.5 leading-relaxed">{cat.description}</p>
                    
                    <div className="flex items-center gap-1 mt-4 text-xs text-brand-gold font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform duration-300">
                      <span>Explore Collection</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Superimposed Counter */}
                  <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-xs text-white font-mono text-xs px-2.5 py-1 rounded-full font-bold">
                    {cat.count} items
                  </span>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FEATURED PRODUCTS CATALOG */}
      <section ref={productsRef} id="products-catalog-section" className="py-20 bg-brand-cream/15 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs uppercase font-mono font-bold tracking-wider text-brand-terracotta mb-2">Our Curated Catalog</h2>
            <h3 id="products-heading" className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon">Excellent Cookware Pieces</h3>
            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              Each piece is certified for food grades and shipped directly to client kitchens. Enter filters or customize query searches down below to locate specific vessels.
            </p>
          </div>

          {/* Interactive Filters Controls */}
          <div className="bg-white rounded-2xl border border-brand-beige/50 p-4 sm:p-6 mb-10 shadow-xs">
            <div className="flex flex-col gap-4">
              
              {/* Category buttons row */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <div className="flex items-center gap-1 shrink-0 text-brand-maroon bg-brand-cream/60 py-1.5 px-3 rounded-lg mr-2 font-semibold text-xs font-mono uppercase">
                  <Filter className="w-3.5 h-3.5 text-brand-terracotta" />
                  <span>Filters:</span>
                </div>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${activeCategory === cat.id ? 'bg-brand-maroon text-white shadow-xs' : 'bg-brand-cream/40 hover:bg-brand-beige/30 text-charcoal/80'}`}
                  >
                    {cat.name} ({cat.count})
                  </button>
                ))}
              </div>

              {/* Dynamic live match counters and status feedback */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-brand-beige/30">
                <p className="text-xs font-mono text-gray-500">
                  Showing <span className="font-bold text-brand-maroon">{filteredProducts.length}</span> of <span className="font-bold">{PRODUCTS.length}</span> premium catalog items
                </p>
                {searchQuery && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-brand-terracotta/15 text-brand-terracotta px-3 py-1 rounded-full font-medium">
                      Search key: "{searchQuery}"
                    </span>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-gray-400 hover:text-brand-maroon hover:underline"
                    >
                      Clear search
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Core Catalog Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div 
                key={product.id} 
                id={`product-card-${product.id}`}
                className="group bg-white rounded-2xl border border-brand-beige/45 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative"
              >
                {/* Visual badge top overlay */}
                <span className="absolute top-3 left-3 z-10 bg-brand-maroon/90 text-brand-gold font-mono text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 rounded">
                  {product.materialType}
                </span>

                {/* Photo space */}
                <div className="h-56 bg-brand-cream relative overflow-hidden group-hover:opacity-95 transition-all">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Text Body details */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center gap-1 mb-1 bg-brand-cream/40 rounded py-0.5 px-2 self-start w-fit">
                      <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
                      <span className="text-[10px] text-brand-maroon font-serif font-bold uppercase tracking-wider">{product.rating} / 5 Rating</span>
                    </div>

                    <h4 className="font-serif font-bold text-charcoal text-base group-hover:text-brand-maroon transition-colors line-clamp-2 leading-snug">
                      {product.name}
                    </h4>

                    <p className="text-gray-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Pricing and Action row */}
                  <div className="pt-4 border-t border-brand-beige/30 mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Price</p>
                      <h5 className="font-serif font-bold text-lg text-brand-terracotta">{product.price}</h5>
                    </div>

                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="bg-brand-maroon hover:bg-brand-terracotta transition-colors text-white font-bold text-xs py-2.5 px-4 rounded-lg cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Emptystate fallback */}
          {filteredProducts.length === 0 && (
            <div className="bg-white rounded-3xl p-16 text-center border border-brand-beige/40 shadow-xs max-w-xl mx-auto mt-10">
              <HelpCircle className="w-16 h-16 text-brand-terracotta/40 mx-auto mb-4" />
              <h4 className="font-serif font-bold text-xl text-brand-maroon">No Cookware Found</h4>
              <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                We couldn't locate any catalog items matching your specific parameters. Try adjusting your category choice or clearing the search query bar.
              </p>
              <button 
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-6 bg-brand-maroon text-white text-xs font-bold px-5 py-2.5 rounded-lg"
              >
                Reset Sourcing Sieve
              </button>
            </div>
          )}

        </div>
      </section>

      {/* PORTFOLIO / GALLERY */}
      <section ref={portfolioRef} id="portfolio-section" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-mono font-bold tracking-wider text-brand-terracotta mb-2 font-semibold">Behind The Slices</h2>
            <h3 className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon">Our Sourcing & Kitchen Portfolio</h3>
            <p className="text-gray-600 mt-4 text-sm sm:text-base">
              A gallery view of our authentic ceramic kilns, handcrafting potters, and traditional hospitality setups in Indian households.
            </p>
          </div>

          {/* Portfolio Tabs filters */}
          <div className="flex justify-center gap-3 mb-12">
            <button 
              onClick={() => setPortfolioFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 border cursor-pointer ${portfolioFilter === 'all' ? 'bg-brand-terracotta border-brand-terracotta text-white shadow-sm' : 'bg-transparent border-brand-beige/50 text-gray-600 hover:text-brand-maroon hover:border-brand-maroon/20'}`}
            >
              All Images
            </button>
            <button 
              onClick={() => setPortfolioFilter('product')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 border cursor-pointer ${portfolioFilter === 'product' ? 'bg-brand-terracotta border-brand-terracotta text-white shadow-sm' : 'bg-transparent border-brand-beige/50 text-gray-600 hover:text-brand-maroon hover:border-brand-maroon/20'}`}
            >
              Product Photography
            </button>
            <button 
              onClick={() => setPortfolioFilter('setup')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-300 border cursor-pointer ${portfolioFilter === 'setup' ? 'bg-brand-terracotta border-brand-terracotta text-white shadow-sm' : 'bg-transparent border-brand-beige/50 text-gray-600 hover:text-brand-maroon hover:border-brand-maroon/20'}`}
            >
              Kitchen Setups
            </button>
          </div>

          {/* Masonry / Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PORTFOLIO.filter(item => portfolioFilter === 'all' || item.category === portfolioFilter).map((item) => (
              <div 
                key={item.id} 
                id={`portfolio-card-${item.id}`}
                onClick={() => setSelectedPortfolio(item)}
                className="group relative rounded-2xl overflow-hidden shadow-2xs hover:shadow-xl border border-brand-beige/40 aspect-4/3 cursor-pointer bg-brand-cream"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                
                {/* Soft gradient bottom overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-maroon/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content shown only on hover */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white text-left translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-mono text-brand-gold text-[9px] uppercase tracking-widest font-bold">{item.subcategory}</span>
                  <h4 className="font-serif text-lg font-bold mt-1 text-white">{item.title}</h4>
                  <p className="text-xs text-white/80 line-clamp-2 mt-1 leading-relaxed">{item.description}</p>
                </div>

                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-xs text-brand-maroon px-2 py-1 rounded text-[10px] font-mono font-bold tracking-wider uppercase shadow-xs group-hover:opacity-0 transition-opacity">
                  {item.category === 'product' ? 'Production' : 'Kitchen Setup'}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* EXPERTISE SECTION */}
      <section id="expertise-section" className="py-20 bg-brand-cream/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Explanation Content */}
            <div className="lg:col-span-6 text-left flex flex-col space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-terracotta">Generations of Wisdom</span>
              <h2 className="font-serif text-3xl sm:text-4xl text-brand-maroon font-bold leading-tight">
                Craftsmanship & Scientific Sourcing Measures
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed sm:text-base">
                Cooking well isn't just about recipes — it demands accurate material chemistry. Our team of sourcing experts thoroughly evaluates molecular features of clay porosity, correct bronze and bell-metal alloy margins, and triple-bonded tri-ply parameters.
              </p>
              
              <div className="p-4 rounded-xl bg-white border border-brand-beige/50 text-left">
                <blockquote className="font-serif text-charcoal/80 italic text-sm">
                  "Traditional Indian kitchen physics are highly scientific. Staggered low heat curves in mud pottery or tin-lined copper neutralize organic acids, maximizing iron absorption and maintaining trace mineral integrity."
                </blockquote>
                <p className="text-xs font-mono font-bold text-brand-terracotta uppercase mt-3">— Sabyasachi Acharya, Cookware Metallurgist</p>
              </div>
            </div>

            {/* Right Interactive Progress Bars */}
            <div className="lg:col-span-6 space-y-6">
              {EXPERTISE.map((exp, index) => (
                <div key={index} className="bg-white rounded-xl p-5 border border-brand-beige/40 shadow-2xs">
                  <div className="flex justify-between items-center mb-1 text-left">
                    <h4 className="font-serif font-bold text-base text-brand-maroon">{exp.title}</h4>
                    <span className="font-mono text-xs bg-brand-maroon/10 text-brand-maroon px-2.5 py-0.5 rounded font-bold">{exp.percentage}% Rating</span>
                  </div>
                  
                  <p className="text-gray-500 text-xs mb-3 text-left leading-normal">{exp.description}</p>
                  
                  {/* Progress bar background */}
                  <div className="w-full h-2.5 bg-brand-beige/40 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-linear-to-r from-brand-maroon to-brand-terracotta rounded-full transition-all duration-1000"
                      style={{ width: `${exp.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* CAROUSEL TESTIMONIALS SECTION */}
      <section ref={testimonialsRef} id="testimonials-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs uppercase font-mono font-bold tracking-wider text-brand-terracotta mb-2 font-semibold">Verified Feedback</h2>
            <h3 className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon">Stories From Warm Kitchens</h3>
          </div>

          <div className="max-w-4xl mx-auto relative px-4">
            
            {/* Testimonials Carousel Box */}
            <div className="bg-brand-cream/35 border border-brand-beige/60 rounded-3xl p-8 sm:p-12 text-center shadow-xs">
              
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(TESTIMONIALS[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <blockquote className="font-serif text-lg sm:text-xl text-charcoal leading-relaxed italic">
                "{TESTIMONIALS[currentTestimonial].review}"
              </blockquote>

              <div className="mt-8 flex items-center justify-center gap-4">
                <img 
                  src={TESTIMONIALS[currentTestimonial].avatar} 
                  alt={TESTIMONIALS[currentTestimonial].name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-maroon shadow-xs"
                />
                <div className="text-left">
                  <h4 className="font-serif font-bold text-brand-maroon leading-none text-base">{TESTIMONIALS[currentTestimonial].name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{TESTIMONIALS[currentTestimonial].location}</p>
                  
                  {TESTIMONIALS[currentTestimonial].verifiedPurchase && (
                    <span className="inline-flex items-center gap-1 mt-1 font-mono text-[9px] font-bold text-[#25D366] uppercase bg-[#25D366]/10 px-2 py-0.5 rounded">
                      <Check className="w-2.5 h-2.5 stroke-[3]" /> Verified Cookware Owner
                    </span>
                  )}
                </div>
              </div>

            </div>

            {/* Nav Arrows */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button 
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-brand-cream hover:bg-brand-maroon hover:text-white text-brand-maroon border border-brand-beige/40 flex items-center justify-center transition-colors shadow-2xs focus:outline-none cursor-pointer"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-1.5">
                {TESTIMONIALS.map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${currentTestimonial === i ? 'bg-brand-maroon w-5' : 'bg-brand-beige'}`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
              <button 
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-brand-cream hover:bg-brand-maroon hover:text-white text-brand-maroon border border-brand-beige/40 flex items-center justify-center transition-colors shadow-2xs focus:outline-none cursor-pointer"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* INTERACTIVE FAQ ACCORDION SECTION */}
      <section id="faq-section" className="py-20 bg-brand-cream/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-mono font-bold tracking-wider text-brand-terracotta mb-2 font-semibold flex items-center justify-center gap-1">
              <HelpCircle className="w-4 h-4" /> FAQ Center
            </h2>
            <h3 className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon">Got Cookware Queries?</h3>
            <p className="text-gray-600 mt-3 text-sm sm:text-base">
              Explore best maintenance practices, health benefits, and transportation warranties for durable heritage selections.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => {
              const isOpen = expandedFAQ === faq.id;
              
              return (
                <div 
                  key={faq.id} 
                  id={faq.id}
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden text-left ${isOpen ? 'border-brand-maroon shadow-md' : 'border-brand-beige/50'}`}
                >
                  <button
                    onClick={() => setExpandedFAQ(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none cursor-pointer"
                  >
                    <span className="font-serif font-bold text-charcoal sm:text-lg pr-4">{faq.question}</span>
                    <span className={`w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-maroon shrink-0 transition-transform ${isOpen ? 'rotate-180 bg-brand-maroon text-white' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-brand-beige/25"
                      >
                        <div className="px-6 py-5 text-gray-600 text-sm leading-relaxed bg-brand-cream/20">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* CONTACT SECTION WITH LIVE INQUIRY FORM */}
      <section ref={contactRef} id="contact-section" className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Box (Business Information details) */}
            <div className="lg:col-span-5 flex flex-col space-y-8 text-left">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-terracotta bg-brand-terracotta/10 px-3.5 py-1 rounded-full">
                  Locate & Reach Us
                </span>
                <h3 id="contact-info-title" className="font-serif font-bold text-3xl sm:text-4xl text-brand-maroon mt-4 leading-tight">
                  Start Your healthy Cooking Chapter today
                </h3>
                <p className="text-gray-500 text-sm sm:text-base mt-2">
                  Have questions about custom weights or sizing? Reach our cookware consultation sages! We offer personal phone support and bulk gifting solutions.
                </p>
              </div>

              {/* Direct links list */}
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-brand-maroon uppercase tracking-wider">Store Location Address</h4>
                    <p className="text-gray-700 text-sm mt-1">
                      Pasidi Pathralu Heritage Retail,<br />
                      Opp. Venkateswara Swamy Temple Lane, Jubilee Hills Block 3,<br />
                      Hyderabad, TS - 500033
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-brand-maroon uppercase tracking-wider font-semibold">Immediate Sourcing Desk</h4>
                    <p className="text-gray-700 text-sm mt-1">
                      <a href="tel:+919876543210" className="hover:underline hover:text-brand-terracotta font-bold transition-colors">+91 98765 43210</a>
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">Click-to-Call enabled for continuous inquiries.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-brand-maroon uppercase tracking-wider">E-Mail Address Desk</h4>
                    <p className="text-gray-700 text-sm mt-1">
                      <a href="mailto:info@pasidipathralu.com" className="hover:underline hover:text-brand-terracotta font-medium">info@pasidipathralu.com</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-maroon/10 text-brand-maroon flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-brand-maroon uppercase tracking-wider">Store Working Hours</h4>
                    <p className="text-gray-700 text-sm mt-1">
                      Monday – Sunday<br />
                      9:00 AM – 8:00 PM <span className="text-brand-terracotta text-xs font-bold">(All Days open)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Call banner */}
              <div className="p-5 rounded-2xl bg-[#25D366]/5 border border-[#25D366]/20 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className="font-serif font-bold text-charcoal text-sm">Need Fast WhatsApp Support?</h5>
                  <p className="text-xs text-gray-500 leading-tight mt-0.5">Start real-time chat about sizing and safe shipping processes instantly.</p>
                  <a 
                    href="https://wa.me/919876543210?text=Hello%20Pasidi%20Pathralu..." 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs text-[#25D366] font-extrabold hover:underline inline-flex items-center gap-1 mt-1.5 uppercase"
                  >
                    <span>Click to WhatsApp Chat</span> <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7 bg-brand-cream/35 border border-brand-beige/50 rounded-3xl p-6 sm:p-10 text-left">
              <h4 className="font-serif font-bold text-2xl text-brand-maroon mb-2">Send Sourcing Question or Custom order</h4>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Fill this authentic form to secure pricing or inquire about product seasoning. Our curators will respond within 4 business hours.
              </p>

              {formSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border-2 border-[#25D366] rounded-2xl p-8 text-center space-y-4 shadow-sm"
                >
                  <div className="w-16 h-16 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-10 h-10 stroke-[3]" />
                  </div>
                  <h5 className="font-serif font-bold text-xl text-charcoal">Inquiry Catalogued Successfully!</h5>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                    Thank you {contactData.fullName || 'there'}. We have received your inquiry for <span className="font-semibold text-brand-maroon">"{contactData.productInquiry || 'General Cookware Sizing'}"</span>. Our team will contact you shortly on your provided phone: {contactData.phone}.
                  </p>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="bg-brand-maroon text-white text-xs font-bold px-6 py-2 rounded-lg"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form id="cookware-inquiry-form" onSubmit={handleContactSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-brand-maroon/80 mb-1.5">Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={contactData.fullName}
                        onChange={(e) => setContactData({...contactData, fullName: e.target.value})}
                        placeholder="e.g., Harini Reddy" 
                        className="w-full px-4 py-3 bg-white border border-brand-beige/60 rounded-xl text-sm focus:outline-none focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-brand-maroon/80 mb-1.5">Phone Number *</label>
                      <input 
                        type="tel" 
                        required
                        value={contactData.phone}
                        onChange={(e) => setContactData({...contactData, phone: e.target.value})}
                        placeholder="e.g., +91 98765 43210" 
                        className="w-full px-4 py-3 bg-white border border-brand-beige/60 rounded-xl text-sm focus:outline-none focus:border-brand-maroon focus:ring-1 focus:ring-brand-maroon"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-brand-maroon/80 mb-1.5">Email Address</label>
                    <input 
                      type="email" 
                      value={contactData.email}
                      onChange={(e) => setContactData({...contactData, email: e.target.value})}
                      placeholder="e.g., name@example.com" 
                      className="w-full px-4 py-3 bg-white border border-brand-beige/60 rounded-xl text-sm focus:outline-none focus:border-brand-maroon"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-brand-maroon/80 mb-1.5">Select Cookware Product of Interest</label>
                    <select 
                      value={contactData.productInquiry}
                      onChange={(e) => setContactData({...contactData, productInquiry: e.target.value})}
                      className="w-full px-4 py-3 bg-white border border-brand-beige/60 rounded-xl text-sm focus:outline-none text-charcoal"
                    >
                      <option value="">-- General Store Inquiry --</option>
                      {PRODUCTS.map(prod => (
                        <option key={prod.id} value={`${prod.name} (${prod.materialType})`}>{prod.name} • {prod.price}</option>
                      ))}
                      <option value="Custom Cookware Set Ordered">Custom Curated Cookware Set</option>
                      <option value="Bulk Corporate Sourcing / Gifting">Bulk Corporate Gifting</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-brand-maroon/80 mb-1.5">Inquiry Message *</label>
                    <textarea 
                      required
                      rows={4}
                      value={contactData.message}
                      onChange={(e) => setContactData({...contactData, message: e.target.value})}
                      placeholder="State any requirements, sizing doubts or delivery custom deadlines here..."
                      className="w-full px-4 py-3 bg-white border border-brand-beige/60 rounded-xl text-sm focus:outline-none focus:border-brand-maroon"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-brand-maroon hover:bg-brand-terracotta text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-colors duration-200 uppercase tracking-wider font-mono shadow-md cursor-pointer"
                  >
                    Submit Sourcing Enquiry
                  </button>

                  <p className="text-[10px] text-center text-gray-500 leading-normal pt-2">
                    🛡️ We protect your digits. No commercial spams ever. Submit safely.
                  </p>
                </form>
              )}

            </div>

          </div>

          {/* Interactive Google Map location display container */}
          <div id="google-map-container" className="mt-16 rounded-2xl overflow-hidden border border-brand-beige/40 shadow-sm h-96 relative bg-linear-to-b from-brand-beige/25 to-white p-3">
            <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-xs border border-brand-beige/45 shadow-lg rounded-xl p-4 max-w-xs z-10 text-left">
              <h5 className="font-serif font-bold text-brand-maroon text-sm">Pasidi Pathralu Jubilee Hills</h5>
              <p className="text-[11px] text-gray-600 mt-1">Visit our direct flagship showroom representing heavy bronze handis and safe clay pots live!</p>
              <div className="flex items-center gap-1.5 mt-2 text-[10px] text-brand-terracotta font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Opp. Venkateswara Temple Lane</span>
              </div>
            </div>
            
            {/* Real elegant map integration using responsive iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m3!1d3806.827222413361!2d78.4069811!3d17.4200424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb90ca30000001%3A0xc367b9fe7ed34fac!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              title="Pasidi Pathralu Showroom Location Store Map"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '0.75rem' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </section>

      {/* STYLISH NEWSLETTER SECTION */}
      <section id="newsletter-section" className="py-16 bg-brand-maroon text-white relative overflow-hidden">
        {/* Abstract terracotta colored circles overlay */}
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-brand-terracotta/20 z-0 pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full bg-brand-gold/15 z-0 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-1 bg-white/10 text-brand-gold px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-semibold">
            <Mail className="w-4.5 h-4.5" /> Newsletter Dispatch
          </span>
          
          <h3 className="font-serif font-bold text-3xl sm:text-4xl">Stay Connected with Pasidi Pathralu</h3>
          
          <p className="max-w-xl mx-auto text-sm text-brand-cream/80 leading-relaxed">
            Receive premium monthly updates on new traditional cookware arrivals, structural kitchen seasoning guides, and private VIP offers directly from Indian founders.
          </p>

          {newsletterSubscribed ? (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="bg-white/10 border border-brand-gold/40 rounded-xl p-4 max-w-md mx-auto"
            >
              <p className="text-sm font-bold text-brand-gold">✨ You are logged onto the VIP Cookware Circle!</p>
              <p className="text-xs text-brand-cream/80 mt-1">We've dispatched local clay seasoning guide PDF to your mailbox.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2 mt-4">
              <input 
                type="email" 
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your personal email..." 
                className="flex-grow px-5 py-3.5 rounded-xl text-charcoal bg-white border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-gold text-sm"
              />
              <button 
                type="submit" 
                className="bg-brand-gold hover:bg-white text-brand-maroon font-extrabold px-6 py-3.5 rounded-xl text-sm transition-colors uppercase tracking-widest font-mono cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-[11px] text-brand-cream/60">No spam. Unsubscribe easily at any trigger. We value your virtual shelf space.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="main-footer" className="bg-charcoal text-gray-300 font-sans border-t border-brand-beige/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            
            {/* Footer First Col */}
            <div className="lg:col-span-4 flex flex-col space-y-4 text-left">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollTo(homeRef)}>
                <div className="w-9 h-9 rounded-full bg-brand-maroon text-brand-gold flex items-center justify-center font-serif font-extrabold text-sm shadow">
                  PP
                </div>
                <span className="font-serif font-bold text-xl text-white tracking-widest">PASIDI PATHRALU</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
                Dedicated to introducing natural material health to global households. Handcrafted earthenware, heavy metallurgical copper jugs, and cast iron tawas, seasoned organically and shipped securely nationwide.
              </p>
              <div className="flex items-center space-x-3 pt-2">
                {['Facebook', 'Instagram', 'YouTube', 'WhatsApp'].map((social) => (
                  <a 
                    key={social}
                    href={social === 'WhatsApp' ? 'https://wa.me/919876543210' : '#'}
                    className="p-2 rounded bg-white/5 hover:bg-brand-maroon/25 hover:text-white text-xs border border-white/10 transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Second Col */}
            <div className="lg:col-span-2 text-left">
              <h4 className="font-serif font-bold text-white uppercase text-xs tracking-widest border-b border-brand-beige/10 pb-3 mb-4">Quick Navigation</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => handleScrollTo(homeRef)} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Home Base</button></li>
                <li><button onClick={() => handleScrollTo(aboutRef)} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">About Us</button></li>
                <li><button onClick={() => handleScrollTo(productsRef)} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left text-brand-gold font-semibold">Products Catalog</button></li>
                <li><button onClick={() => handleScrollTo(portfolioRef)} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Portfolio Gallery</button></li>
                <li><button onClick={() => handleScrollTo(testimonialsRef)} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Testimonials</button></li>
                <li><button onClick={() => handleScrollTo(contactRef)} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Store Contact</button></li>
              </ul>
            </div>

            {/* Footer Third Col */}
            <div className="lg:col-span-3 text-left">
              <h4 className="font-serif font-bold text-white uppercase text-xs tracking-widest border-b border-brand-beige/10 pb-3 mb-4">Cookware Realms</h4>
              <ul className="space-y-2.5 text-xs">
                <li><button onClick={() => handleCategorySelect('clay')} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Clay Cookware pots</button></li>
                <li><button onClick={() => handleCategorySelect('ceramic')} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Ceramic Serving bowls</button></li>
                <li><button onClick={() => handleCategorySelect('steel')} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left font-semibold text-brand-beige">Premium Stainless Steel</button></li>
                <li><button onClick={() => handleCategorySelect('copper')} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Copper Healing Pitchers</button></li>
                <li><button onClick={() => handleCategorySelect('brass')} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Traditional Heavy Brass</button></li>
                <li><button onClick={() => handleCategorySelect('castiron')} className="hover:text-brand-gold hover:underline transition-colors cursor-pointer text-left">Heavy Cast Iron Skillets</button></li>
              </ul>
            </div>

            {/* Footer Fourth Col */}
            <div className="lg:col-span-3 text-left">
              <h4 className="font-serif font-bold text-white uppercase text-xs tracking-widest border-b border-brand-beige/10 pb-3 mb-4">Customer Support</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li><button onClick={() => { handleScrollTo(contactRef); setExpandedFAQ('faq-01'); }} className="hover:text-white transition-colors cursor-pointer text-left">FAQs Sheet</button></li>
                <li><a href="#" className="hover:text-white transition-colors">National Shipping Guarantee</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Hygienic Sourcing audits</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Principles</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & SAGE usage conditions</a></li>
              </ul>
            </div>

          </div>

          <div className="border-t border-brand-beige/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
            <p className="text-left font-mono">
              © {new Date().getFullYear()} Pasidi Pathralu. All Rights Reserved. Crafted for health-centered Indian kitchens.
            </p>
            <div className="flex items-center gap-4">
              <span>FSSAI Certified Sourcing</span>
              <span>•</span>
              <span>Handcrafted with pride in Andhra Pradesh</span>
            </div>
          </div>

        </div>
      </footer>

      {/* BACK TO TOP FLOATING BUTTON */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-brand-maroon hover:bg-brand-terracotta text-white rounded-full flex items-center justify-center shadow-lg cursor-pointer focus:outline-none border border-brand-beige/20 transition-colors"
            title="Go to Top"
          >
            <ArrowUp className="w-5 h-5 text-brand-gold stroke-[3]" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* PRODUCT DETAILS MODAL (ACCESSIBLE DRAWER) */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-brand-beige/50 grid grid-cols-1 md:grid-cols-12 relative"
            >
              
              {/* Close button modal header */}
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-charcoal hover:bg-brand-maroon hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                aria-label="Close detail view"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Slider left: Cookware picture */}
              <div className="md:col-span-5 h-64 md:h-full relative bg-brand-cream">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover" 
                />
                
                {/* Product spec overlays */}
                <span className="absolute bottom-4 left-4 bg-brand-maroon text-brand-gold text-xs font-mono font-bold tracking-widest px-3.5 py-1.5 rounded-full uppercase">
                  {selectedProduct.materialType}
                </span>
              </div>

              {/* Slider right: Description benefits and inquiry calls */}
              <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between text-left space-y-6">
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-bold text-brand-terracotta uppercase bg-brand-terracotta/10 px-2.5 py-1 rounded">
                      Category: {selectedProduct.category[0].toUpperCase() + selectedProduct.category.slice(1)}
                    </span>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                      <span className="font-bold text-charcoal">{selectedProduct.rating} / 5 Customer Rating</span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-brand-maroon leading-tight">
                    {selectedProduct.name}
                  </h3>

                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-gray-400 font-mono tracking-widest uppercase">Pricing</span>
                    <span className="font-serif text-2xl font-bold text-brand-terracotta">{selectedProduct.price}</span>
                    <span className="text-[10px] text-[#25D366] font-mono uppercase bg-[#25D366]/10 px-2 rounded-full font-bold">In stock</span>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    
                    {/* Benefits section */}
                    <div className="space-y-2">
                      <h4 className="font-serif font-bold text-xs text-brand-maroon uppercase tracking-wider">Health Benefits</h4>
                      <ul className="space-y-1.5">
                        {selectedProduct.benefits.map((ben, idx) => (
                          <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                            <span className="text-[#25D366] mt-0.5 shrink-0">✔</span>
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Features section */}
                    <div className="space-y-2">
                      <h4 className="font-serif font-bold text-xs text-brand-maroon uppercase tracking-wider">Master Specs</h4>
                      <ul className="space-y-1.5">
                        {selectedProduct.features.map((feat, idx) => (
                          <li key={idx} className="text-xs text-gray-600 flex items-start gap-1.5">
                            <span className="text-brand-terracotta mt-0.5 shrink-0">✦</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>

                {/* Micro Actions Panel inside modal */}
                <div className="pt-6 border-t border-brand-beige/30 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  <a 
                    href={`https://wa.me/919876543210?text=Hello%20Pasidi%20Pathralu,%20I%20am%20interested%20in%20ordering%20the%20${encodeURIComponent(selectedProduct.name)}%20for%20${encodeURIComponent(selectedProduct.price)}.`}
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold p-3.5 rounded-xl text-xs transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire via WhatsApp</span>
                  </a>

                  <button 
                    onClick={() => selectProductForInquiry(selectedProduct)}
                    className="flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-terracotta text-white font-bold p-3.5 rounded-xl text-xs transition-colors shadow-sm cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-brand-gold" />
                    <span>Inquire / Pre-Order Here</span>
                  </button>

                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PORTFOLIO LIGHTBOX VIEW */}
      <AnimatePresence>
        {selectedPortfolio && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPortfolio(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-3 border border-white/20"
            >
              <button 
                onClick={() => setSelectedPortfolio(null)}
                className="absolute top-6 right-6 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-brand-maroon text-white flex items-center justify-center transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-16/10 bg-black rounded-lg overflow-hidden relative">
                <img 
                  src={selectedPortfolio.image} 
                  alt={selectedPortfolio.title} 
                  className="w-full h-full object-cover" 
                />
              </div>

              <div className="p-6 text-left space-y-2 bg-brand-cream/40">
                <span className="font-mono text-brand-terracotta text-xs uppercase tracking-widest font-bold">
                  {selectedPortfolio.subcategory} • {selectedPortfolio.category === 'product' ? 'Production Asset' : 'Showroom / Kitchen'}
                </span>
                
                <h4 className="font-serif text-xl font-bold text-brand-maroon">
                  {selectedPortfolio.title}
                </h4>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {selectedPortfolio.description}
                </p>

                <div className="pt-4 flex items-center justify-between border-t border-brand-beige/25 mt-4">
                  <p className="text-[10px] text-gray-500 font-mono">Pasidi Pathralu Authenticates All Photographs</p>
                  <button 
                    onClick={() => { setSelectedPortfolio(null); handleScrollTo(contactRef); }}
                    className="text-xs text-brand-maroon font-serif font-bold hover:underline flex items-center gap-1"
                  >
                    <span>Request Custom Cookware setup Sinks</span> <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
