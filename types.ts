
export interface Product {
  id: string;
  name: string;
  category: 'Grains' | 'Spices' | 'Pulses' | 'Vegetables';
  description: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export enum AppSection {
  HOME = 'home',
  ABOUT = 'about',
  PRODUCTS = 'products',
  QUALITY = 'quality',
  CONTACT = 'contact'
}
