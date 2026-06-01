// Comprehensive food database with common Indian and international foods
export const FOOD_DATABASE = [
  // Indian Foods
  { id: 1, name: 'Paneer (100g)', calories: 265, category: 'Protein', type: 'indian' },
  { id: 2, name: 'Rice (1 cup cooked)', calories: 206, category: 'Carbs', type: 'indian' },
  { id: 3, name: 'Roti/Chapati (1)', calories: 71, category: 'Carbs', type: 'indian' },
  { id: 4, name: 'Dal (1 cup)', calories: 206, category: 'Protein', type: 'indian' },
  { id: 5, name: 'Chicken Curry (1 bowl)', calories: 340, category: 'Protein', type: 'indian' },
  { id: 6, name: 'Biryani (1 serving)', calories: 500, category: 'Mixed', type: 'indian' },
  { id: 7, name: 'Samosa (1)', calories: 175, category: 'Snacks', type: 'indian' },
  { id: 8, name: 'Naan Bread (1)', calories: 262, category: 'Carbs', type: 'indian' },
  { id: 9, name: 'Idli (1)', calories: 39, category: 'Carbs', type: 'indian' },
  { id: 10, name: 'Dosa (1)', calories: 133, category: 'Carbs', type: 'indian' },
  { id: 11, name: 'Butter Chicken (1 bowl)', calories: 280, category: 'Protein', type: 'indian' },
  { id: 12, name: 'Palak Paneer (1 bowl)', calories: 320, category: 'Mixed', type: 'indian' },
  { id: 13, name: 'Chole Bhature (1 serving)', calories: 450, category: 'Mixed', type: 'indian' },
  { id: 14, name: 'Aloo Paratha (1)', calories: 300, category: 'Carbs', type: 'indian' },

  // Dairy & Milk Products
  { id: 15, name: 'Milk (1 cup)', calories: 150, category: 'Dairy', type: 'dairy' },
  { id: 16, name: 'Yogurt (1 cup)', calories: 100, category: 'Dairy', type: 'dairy' },
  { id: 17, name: 'Cheese (1 oz)', calories: 113, category: 'Dairy', type: 'dairy' },
  { id: 18, name: 'Paneer (250g)', calories: 660, category: 'Protein', type: 'dairy' },
  { id: 19, name: 'Ice Cream (1 scoop)', calories: 137, category: 'Dairy', type: 'dairy' },

  // Proteins
  { id: 20, name: 'Chicken Breast (100g)', calories: 165, category: 'Protein', type: 'protein' },
  { id: 21, name: 'Egg (1)', calories: 78, category: 'Protein', type: 'protein' },
  { id: 22, name: 'Fish (100g)', calories: 150, category: 'Protein', type: 'protein' },
  { id: 23, name: 'Mutton (100g)', calories: 215, category: 'Protein', type: 'protein' },
  { id: 24, name: 'Tofu (100g)', calories: 76, category: 'Protein', type: 'protein' },

  // Vegetables
  { id: 25, name: 'Broccoli (1 cup)', calories: 55, category: 'Vegetables', type: 'veg' },
  { id: 26, name: 'Carrot (1 medium)', calories: 25, category: 'Vegetables', type: 'veg' },
  { id: 27, name: 'Potato (1 medium)', calories: 103, category: 'Vegetables', type: 'veg' },
  { id: 28, name: 'Tomato (1 medium)', calories: 22, category: 'Vegetables', type: 'veg' },
  { id: 29, name: 'Cucumber (1 medium)', calories: 45, category: 'Vegetables', type: 'veg' },
  { id: 30, name: 'Spinach (1 cup)', calories: 7, category: 'Vegetables', type: 'veg' },

  // Fruits
  { id: 31, name: 'Apple (1 medium)', calories: 95, category: 'Fruits', type: 'fruit' },
  { id: 32, name: 'Banana (1 medium)', calories: 105, category: 'Fruits', type: 'fruit' },
  { id: 33, name: 'Orange (1 medium)', calories: 62, category: 'Fruits', type: 'fruit' },
  { id: 34, name: 'Mango (1 medium)', calories: 135, category: 'Fruits', type: 'fruit' },
  { id: 35, name: 'Strawberry (1 cup)', calories: 49, category: 'Fruits', type: 'fruit' },
  { id: 36, name: 'Watermelon (1 cup)', calories: 46, category: 'Fruits', type: 'fruit' },

  // Fast Food & Snacks
  { id: 37, name: 'Pizza (1 slice)', calories: 285, category: 'Snacks', type: 'fastfood' },
  { id: 38, name: 'Burger (1)', calories: 354, category: 'Snacks', type: 'fastfood' },
  { id: 39, name: 'Fries (1 medium)', calories: 365, category: 'Snacks', type: 'fastfood' },
  { id: 40, name: 'Sandwich (1)', calories: 250, category: 'Snacks', type: 'fastfood' },
  { id: 41, name: 'Chips (1 oz)', calories: 152, category: 'Snacks', type: 'snacks' },
  { id: 42, name: 'Nuts (1 oz)', calories: 161, category: 'Snacks', type: 'snacks' },
  { id: 43, name: 'Popcorn (3 cups)', calories: 93, category: 'Snacks', type: 'snacks' },
  { id: 44, name: 'Chocolate Bar (1)', calories: 235, category: 'Snacks', type: 'snacks' },
  { id: 45, name: 'Biscuit (1)', calories: 50, category: 'Snacks', type: 'snacks' },

  // Beverages
  { id: 46, name: 'Coffee (1 cup)', calories: 2, category: 'Beverages', type: 'beverage' },
  { id: 47, name: 'Tea (1 cup)', calories: 2, category: 'Beverages', type: 'beverage' },
  { id: 48, name: 'Juice (1 glass)', calories: 140, category: 'Beverages', type: 'beverage' },
  { id: 49, name: 'Soft Drink (1 can)', calories: 140, category: 'Beverages', type: 'beverage' },
  { id: 50, name: 'Milkshake (1 cup)', calories: 250, category: 'Beverages', type: 'beverage' },
  { id: 51, name: 'Smoothie (1 cup)', calories: 200, category: 'Beverages', type: 'beverage' },
];

export const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

export const getFoodsByCategory = (category) => {
  return FOOD_DATABASE.filter((food) => food.category === category);
};

export const searchFoods = (query) => {
  const lowerQuery = query.toLowerCase();
  return FOOD_DATABASE.filter((food) =>
    food.name.toLowerCase().includes(lowerQuery)
  );
};

export const getFoodCategories = () => {
  return [...new Set(FOOD_DATABASE.map((food) => food.category))];
};
