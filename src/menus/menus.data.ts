export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const INITIAL_MENUS: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับ', shop: 'ครัวคุณแม่', category: 'rice', price: 60, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือ', shop: 'เรือนไทย', category: 'noodle', price: 50, spicyLevel: 2 },
  { id: 3, name: 'ชาเย็น', shop: 'ครัวคุณแม่', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 4, name: 'ข้าวเหนียวมะม่วง', shop: 'เรือนไทย', category: 'dessert', price: 80, spicyLevel: 0 },
  { id: 5, name: 'Pad Thai', shop: 'Thai Corner', category: 'noodle', price: 120, spicyLevel: 1 },
];