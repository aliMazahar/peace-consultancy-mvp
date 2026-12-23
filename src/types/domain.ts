export type DomainId =
  | 'logistics'
  | 'education'
  | 'trainings'
  | 'catering'
  | 'construction'
  | 'hr'
  | 'tax'
  | 'realestate'
  | 'legal'
  | 'contact';

export interface ServiceOffering {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  typicalTurnaround: string;
}

export interface DomainConfig {
  id: DomainId;
  tabLabel: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  accentColor: string;
  metrics: { label: string; value: string }[];
  offerings: ServiceOffering[];
  processSteps: string[];
}

export interface InquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  domain: string;
  message: string;
  preferredContact: 'email' | 'phone' | 'whatsapp';
}
