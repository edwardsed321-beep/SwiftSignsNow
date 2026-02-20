export interface QuoteFormData {
  productType: string;
  size: string;
  customSize: string;
  quantity: number;
  material: string;
  hasArtwork: boolean;
  needsDesign: boolean;
  timeline: string;
  deliveryMethod: string;
  deliveryAddress: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  businessName: string;
  notes: string;
  requestCall: boolean;
  preferredContactTime: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  material: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  business: string;
  projectType: string;
  text: string;
  rating: number;
}

export interface Bundle {
  id: string;
  title: string;
  description: string;
  items: string[];
  popular?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  sizes: string[];
  materials: string[];
  description: string;
  typicalTurnaround: string;
  useCases: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}
