
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'pane' | 'pasticceria' | 'rosticceria';
  image: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export enum Section {
  HOME = 'home',
  PRODUCTS = 'products',
  ABOUT = 'about',
  AI_ASSISTANT = 'ai_assistant',
  CONTACT = 'contact'
}
