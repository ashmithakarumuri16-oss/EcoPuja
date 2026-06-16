export interface Temple {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  contactPerson: string;
  phone: string;
  email: string;
  flowerWastePerDay: number; // in kg
  createdAt: string;
}

export interface Household {
  id: string;
  fullName: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  poojaFrequency: 'Daily' | 'Weekly' | 'Occasional';
  flowerWastePerWeek: number; // in kg
  createdAt: string;
}

export interface Vendor {
  id: string;
  name: string;
  businessType: 'Agarbathi Maker' | 'Perfume Maker' | 'Compost Maker' | 'Natural Dye Producer' | 'Candle Maker';
  location: string;
  contactNumber: string;
  email: string;
  description: string;
  logoUrl?: string;
  website?: string;
}

export interface ReuseIdea {
  id: string;
  title: string;
  tagline: string;
  description: string;
  extendedDescription: string;
  steps: string[];
  benefits: string[];
  imageUrl: string;
  impactScore: number; // 1-10
}

export interface Message {
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  role: 'temple' | 'household' | 'vendor';
  name: string;
  phone: string;
  address: string;
  city: string;
  createdAt: any; // Firestore Timestamp or ISO string
  updatedAt?: any; // Firestore Timestamp or ISO string
  
  // Temple specific
  state?: string;
  contactPerson?: string;
  flowerWastePerDay?: number;
  
  // Household specific
  flowerWastePerWeek?: number;
  poojaFrequency?: 'Daily' | 'Weekly' | 'Occasional';
  
  // Vendor specific
  businessType?: 'Agarbathi Maker' | 'Perfume Maker' | 'Compost Maker' | 'Natural Dye Producer' | 'Candle Maker';
  description?: string;
  website?: string;
  logoUrl?: string;
}

