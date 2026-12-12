export type ServiceIssueId = 
  | 'emergency_tow'
  | 'flatbed_tow'
  | 'jump_start'
  | 'flat_tire'
  | 'car_lockout'
  | 'fuel_delivery'
  | 'winch_recovery'
  | 'motorcycle_tow';

export interface ServiceItem {
  id: ServiceIssueId;
  title: string;
  shortDesc: string;
  tagline: string;
  iconName?: string;
  typicalResponse: string;
  startingRateNote: string;
}

export interface DispatchFormData {
  fullName: string;
  phone: string;
  location: string;
  vehicle: string; // Year, Make, Model
  serviceIssue: ServiceIssueId;
  notes?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  vehicle: string;
  serviceType: string;
  stars: number;
  timeAgo: string;
  quote: string;
  verified: boolean;
}

export interface ServiceArea {
  name: string;
  zone: 'Travis County' | 'Williamson County' | 'Hays County';
  avgArrivalMin: number;
  activeUnits: number;
  highlightRoute: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Response Time' | 'Pricing' | 'Insurance' | 'Equipment';
}
