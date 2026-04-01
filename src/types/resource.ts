export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'material' | 'book' | 'tool';
  skill: 'programming' | 'design' | 'music' | 'language' | 'business' | 'cooking';
  level: 'beginner' | 'intermediate' | 'advanced';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  duration?: string;
  author: string;
  thumbnail: string;
  tags: string[];
  featured: boolean;
  isHot?: boolean;
  hotRank?: number;
  students?: number;
}

export interface CartItem extends Resource {
  quantity: number;
  addedAt: Date;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  isOpen: boolean;
}