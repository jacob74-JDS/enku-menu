export type Category = 'All' | 'Lunch' | 'Dinner' | 'Dessert' | 'Drinks';

export interface FoodItem {
  id: number;
  name: string;
  price: number;
  currency: string;
  ingredients: string;
  imageUrl: string;
  category: Exclude<Category, 'All'>;
  isPopular?: boolean;
}
