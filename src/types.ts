export interface Product {
  id: string;
  title: string;
  price: string;
  currency: string;
  description: string;
  features: string[];
  imageUrl: string;
  media?: { type: 'image' | 'video'; url: string }[];
  affiliateUrl: string;
  badges?: string[];
}
