export interface Service {
  id: string;
  title: string;
  desc: string;
  iconName: string;
  benefits: string[];
}

export interface PortfolioItem {
  id: string;
  name: string;
  category: 'ordering' | 'social' | 'apps' | 'branding';
  desc: string;
  longDesc: string;
  link: string;
  results: string;
  stats: { label: string; value: string }[];
  tags: string[];
  mockupText?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  business: string;
  rating: number;
}
