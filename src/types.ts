export interface Activity {
  id: string;
  title: string;
  description: string;
  category: 'healthcare' | 'education' | 'women' | 'environment' | 'rural' | 'general';
  image: string;
  fullContent?: string;
  impact?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  status: 'ongoing' | 'proposed' | 'completed' | 'upcoming' | '';
  location: string;
  beneficiaries: string;
  details: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface BeneficiaryStory {
  id: string;
  name: string;
  location: string;
  pillar: 'Healthcare' | 'Education' | 'Livelihood' | 'Community';
  quote: string;
  story: string;
  image: string;
  outcome: string;
}

export interface Achievement {
  id: string;
  year: string;
  title: string;
  description: string;
  metric: string;
}

export interface GalleryVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  category: string;
  videoUrl?: string;
}

export interface GalleryEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  category: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  type: 'news' | 'update';
  tag: string;
  image?: string;
}

export interface Quote {
  text: string;
  author: string;
  role?: string;
}

export interface LeaderSectionItem {
  label?: string;
  text: string;
}

export interface LeaderSection {
  heading: string;
  intro?: string;
  items: LeaderSectionItem[];
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  subtitle: string;
  image: string;
  bio: string;
  executiveSummary: string;
  sections: LeaderSection[];
  quote?: string;
  closingNote?: {
    heading: string;
    text: string;
  };
  galleryImages?: string[];
  socials: {
    twitter?: string;
    linkedin?: string;
    facebook?: string;
  };
}

export interface Blog {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  author: string;
  content: string[];
}

export interface VolunteerRegistration {
  name: string;
  email: string;
  phone: string;
  address: string;
  occupation: string;
  message: string;
}

export interface DonationDetails {
  amount: number;
  name: string;
  email: string;
  phone: string;
  paymentMethod: 'upi' | 'bank_transfer' | 'qr';
  pan?: string;
  address?: string;
  utrNumber?: string;
  receiptId?: string;
  date?: string;
}

export interface BankDetails {
  accountName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branch: string;
  accountType: string;
  upiId: string;
  taxExemption: string;
  panNumber: string;
}

export interface TrustLegalDetails {
  ngoName: string;
  ngoType: string;
  registrationNumber: string;
  registrationDate: string;
  darpanId: string;
  section12A: string;
  section80G: string;
  registeredOffice: string;
  contactPhone: string;
  contactEmail: string;
  secondaryEmail?: string;
  website: string;
}
