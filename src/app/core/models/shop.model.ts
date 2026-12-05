export interface Shop {
  id: number;
  name: string;
  image: string;
  city: string;
  address: string;
  phone: string;
  categories: string[];
  description: string;
  services?: string[];
  isDemo?: boolean;
}
