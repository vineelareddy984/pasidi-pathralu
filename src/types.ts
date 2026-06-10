/**
 * Types and Interfaces for Pasidi Pathralu Cookware Website
 */

export interface Product {
  id: string;
  name: string;
  materialType: string;
  category: string; // 'clay' | 'ceramic' | 'steel' | 'copper' | 'brass' | 'castiron' | 'storage'
  description: string;
  price: string;
  image: string;
  rating: number;
  benefits: string[];
  features: string[];
  inStock: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'product' | 'setup';
  subcategory: string; // e.g. 'Clay pots', 'Traditional kitchen'
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  review: string;
  avatar: string;
  verifiedPurchase: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'maintenance' | 'safety' | 'benefits' | 'delivery';
}

export interface ContactInquiry {
  fullName: string;
  phone: string;
  email: string;
  productInquiry: string;
  message: string;
}
