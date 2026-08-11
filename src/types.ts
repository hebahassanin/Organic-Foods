export interface HeaderProps {
  title: string;
}

export interface ProductProps {
  id: number;
  title: string;
  price: number;
  discount: number;
  rating: number;
  image: string;
  features?: string[];
  category: string;
}

export interface PageHeroProps {
  title: string;
  subtitle?: string;
  description: string;
  image: string;
  buttonText?: string;
}

export interface OfferCardProps {
  title: string;
  subtitle: string;
  offer: string;
  buttonText: string;
  image: string;
  large?: boolean;
  link: string;
}