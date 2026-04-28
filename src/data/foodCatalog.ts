// Basic catalog of Pakistani foods with approximate base macros per standard 100g serving or unit
// This is used to prime the AI and provide structured fallbacks or suggestions

export interface FoodItem {
  id: string;
  name: string;
  localName: string;
  category: 'meal' | 'snack' | 'staple' | 'drink';
  baseUnit: string;
  macros: {
    calories: number;
    protein: number; // in grams
    carbs: number;   // in grams
    fats: number;    // in grams
  };
  estPricePKR: number; // Rough estimate per serving
}

export const PAKISTANI_FOOD_CATALOG: Record<string, FoodItem> = {
  beef_nihari: {
    id: 'beef_nihari',
    name: 'Beef Nihari',
    localName: 'Nihari',
    category: 'meal',
    baseUnit: '1 plate (approx 250g)',
    macros: { calories: 450, protein: 35, carbs: 15, fats: 28 },
    estPricePKR: 400
  },
  chicken_biryani: {
    id: 'chicken_biryani',
    name: 'Chicken Biryani',
    localName: 'Biryani',
    category: 'meal',
    baseUnit: '1 plate (approx 350g)',
    macros: { calories: 550, protein: 25, carbs: 65, fats: 20 },
    estPricePKR: 350
  },
  daal_chawal: {
    id: 'daal_chawal',
    name: 'Lentils with Rice',
    localName: 'Daal Chawal',
    category: 'meal',
    baseUnit: '1 plate (approx 300g)',
    macros: { calories: 400, protein: 14, carbs: 70, fats: 8 },
    estPricePKR: 150
  },
  whole_wheat_roti: {
    id: 'whole_wheat_roti',
    name: 'Whole Wheat Roti',
    localName: 'Roti',
    category: 'staple',
    baseUnit: '1 roti (approx 60g)',
    macros: { calories: 120, protein: 4, carbs: 25, fats: 0.5 },
    estPricePKR: 25
  },
  halwa_puri: {
    id: 'halwa_puri',
    name: 'Halwa Puri (2 puris + halwa/chana)',
    localName: 'Halwa Puri',
    category: 'meal',
    baseUnit: '1 plate',
    macros: { calories: 750, protein: 12, carbs: 85, fats: 42 },
    estPricePKR: 180
  },
  aloo_paratha: {
    id: 'aloo_paratha',
    name: 'Potato Stuffed Flatbread',
    localName: 'Aloo Paratha',
    category: 'meal',
    baseUnit: '1 paratha (approx 150g)',
    macros: { calories: 350, protein: 7, carbs: 45, fats: 16 },
    estPricePKR: 100
  },
  chicken_karahi: {
    id: 'chicken_karahi',
    name: 'Chicken Karahi',
    localName: 'Chicken Karahi',
    category: 'meal',
    baseUnit: '1 serving (approx 200g)',
    macros: { calories: 380, protein: 32, carbs: 12, fats: 24 },
    estPricePKR: 500
  }
};
