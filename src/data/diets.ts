export interface MealItem {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  recipeId?: string
}

export interface DayPlan {
  day: string
  meals: {
    breakfast: MealItem
    lunch: MealItem
    dinner: MealItem
    snack: MealItem
  }
}

export interface Diet {
  id: string
  name: string
  description: string
  longDescription: string
  image: string
  color: string
  bgColor: string
  textColor: string
  emoji: string
  macros: { protein: number; fat: number; carbs: number }
  targetCalories: number
  benefits: string[]
  restrictions: string[]
  weekPlan: DayPlan[]
  linkedExercises: string[]
}

export const diets: Diet[] = [
  {
    id: 'keto',
    name: 'Ketogenic',
    description: 'High-fat, very low-carb diet that shifts your body into ketosis for fat burning.',
    longDescription:
      'The ketogenic diet is a high-fat, adequate-protein, low-carbohydrate eating plan. By drastically reducing carbohydrate intake and replacing it with fat, your body enters a metabolic state called ketosis. In ketosis, your body becomes incredibly efficient at burning fat for energy.',
    image: 'https://picsum.photos/seed/keto-avocado/800/500',
    color: '#f97316',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600',
    emoji: '🥑',
    macros: { protein: 25, fat: 65, carbs: 10 },
    targetCalories: 1800,
    benefits: ['Rapid fat loss', 'Reduced appetite', 'Improved mental clarity', 'Stable energy levels', 'Lower blood sugar'],
    restrictions: ['Bread & grains', 'Sugar & sweets', 'Most fruits', 'Legumes', 'Root vegetables'],
    weekPlan: [
      {
        day: 'Monday',
        meals: {
          breakfast: { name: 'Scrambled Eggs with Avocado', calories: 420, protein: 22, carbs: 4, fat: 36, recipeId: 'keto-eggs' },
          lunch: { name: 'Grilled Chicken Caesar Salad', calories: 480, protein: 38, carbs: 8, fat: 34, recipeId: 'caesar-salad' },
          dinner: { name: 'Salmon with Asparagus', calories: 520, protein: 42, carbs: 6, fat: 35, recipeId: 'keto-salmon' },
          snack: { name: 'Almonds & Cheese', calories: 280, protein: 12, carbs: 4, fat: 22 },
        },
      },
      {
        day: 'Tuesday',
        meals: {
          breakfast: { name: 'Keto Pancakes with Berries', calories: 380, protein: 18, carbs: 8, fat: 28 },
          lunch: { name: 'BLT Lettuce Wraps', calories: 440, protein: 28, carbs: 6, fat: 32 },
          dinner: { name: 'Ground Beef Taco Bowls', calories: 560, protein: 40, carbs: 10, fat: 38 },
          snack: { name: 'Celery with Almond Butter', calories: 220, protein: 8, carbs: 6, fat: 18 },
        },
      },
      {
        day: 'Wednesday',
        meals: {
          breakfast: { name: 'Bacon & Egg Cups', calories: 400, protein: 26, carbs: 2, fat: 32 },
          lunch: { name: 'Tuna Stuffed Avocado', calories: 460, protein: 32, carbs: 4, fat: 34 },
          dinner: { name: 'Pork Tenderloin with Broccoli', calories: 540, protein: 44, carbs: 8, fat: 32 },
          snack: { name: 'Hard-Boiled Eggs', calories: 180, protein: 14, carbs: 1, fat: 12 },
        },
      },
    ],
    linkedExercises: ['hiit', 'strength'],
  },
  {
    id: 'vegan',
    name: 'Vegan',
    description: 'Plant-based diet eliminating all animal products for ethical and health benefits.',
    longDescription:
      'A vegan diet excludes all animal products including meat, dairy, and eggs. Rich in fruits, vegetables, legumes, and whole grains, it provides numerous health benefits and supports environmental sustainability. Proper planning ensures adequate protein and micronutrient intake.',
    image: 'https://picsum.photos/seed/vegan-bowl/800/500',
    color: '#22c55e',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600',
    emoji: '🥦',
    macros: { protein: 18, fat: 28, carbs: 54 },
    targetCalories: 1700,
    benefits: ['Heart health', 'Weight management', 'Lower cancer risk', 'Improved gut health', 'Environmental impact'],
    restrictions: ['Meat & poultry', 'Fish & seafood', 'Dairy products', 'Eggs', 'Honey & gelatin'],
    weekPlan: [
      {
        day: 'Monday',
        meals: {
          breakfast: { name: 'Overnight Oats with Berries', calories: 380, protein: 14, carbs: 62, fat: 8, recipeId: 'overnight-oats' },
          lunch: { name: 'Chickpea Buddha Bowl', calories: 520, protein: 22, carbs: 72, fat: 14 },
          dinner: { name: 'Lentil Dal with Rice', calories: 480, protein: 24, carbs: 78, fat: 8, recipeId: 'lentil-dal' },
          snack: { name: 'Mixed Nuts & Dried Fruit', calories: 260, protein: 8, carbs: 28, fat: 14 },
        },
      },
      {
        day: 'Tuesday',
        meals: {
          breakfast: { name: 'Green Smoothie Bowl', calories: 340, protein: 12, carbs: 54, fat: 8 },
          lunch: { name: 'Quinoa Veggie Salad', calories: 460, protein: 18, carbs: 64, fat: 12 },
          dinner: { name: 'Black Bean Tacos', calories: 520, protein: 22, carbs: 80, fat: 10 },
          snack: { name: 'Apple with Peanut Butter', calories: 240, protein: 8, carbs: 30, fat: 10 },
        },
      },
      {
        day: 'Wednesday',
        meals: {
          breakfast: { name: 'Avocado Toast on Whole Grain', calories: 360, protein: 12, carbs: 48, fat: 16 },
          lunch: { name: 'Tomato Lentil Soup', calories: 380, protein: 20, carbs: 60, fat: 6 },
          dinner: { name: 'Tofu Stir-Fry with Vegetables', calories: 480, protein: 28, carbs: 56, fat: 14 },
          snack: { name: 'Hummus with Veggies', calories: 200, protein: 8, carbs: 24, fat: 8 },
        },
      },
    ],
    linkedExercises: ['yoga', 'cardio'],
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    description: 'Heart-healthy diet inspired by coastal Mediterranean cuisines, rich in olive oil and fish.',
    longDescription:
      'The Mediterranean diet is inspired by the traditional eating habits of people living along the Mediterranean coast. It emphasizes fruits, vegetables, whole grains, legumes, nuts, and healthy fats like olive oil, with moderate amounts of fish and poultry, and limited red meat.',
    image: 'https://picsum.photos/seed/mediterranean-plate/800/500',
    color: '#3b82f6',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
    emoji: '🫒',
    macros: { protein: 20, fat: 35, carbs: 45 },
    targetCalories: 1900,
    benefits: ['Cardiovascular health', 'Longevity', 'Brain health', 'Anti-inflammatory', 'Balanced nutrition'],
    restrictions: ['Processed foods', 'Red meat (limit)', 'Added sugars', 'Refined grains', 'Trans fats'],
    weekPlan: [
      {
        day: 'Monday',
        meals: {
          breakfast: { name: 'Greek Yogurt with Honey & Walnuts', calories: 340, protein: 18, carbs: 36, fat: 14 },
          lunch: { name: 'Greek Salad with Feta', calories: 420, protein: 16, carbs: 28, fat: 28, recipeId: 'greek-salad' },
          dinner: { name: 'Baked Cod with Vegetables', calories: 520, protein: 42, carbs: 38, fat: 18 },
          snack: { name: 'Olives & Whole Grain Crackers', calories: 240, protein: 6, carbs: 28, fat: 12 },
        },
      },
      {
        day: 'Tuesday',
        meals: {
          breakfast: { name: 'Shakshuka (Poached Eggs in Tomato)', calories: 380, protein: 22, carbs: 26, fat: 22 },
          lunch: { name: 'Hummus Wrap with Roasted Veggies', calories: 460, protein: 18, carbs: 58, fat: 16 },
          dinner: { name: 'Grilled Salmon with Quinoa', calories: 580, protein: 44, carbs: 46, fat: 22 },
          snack: { name: 'Fresh Fruit & Almonds', calories: 220, protein: 6, carbs: 32, fat: 10 },
        },
      },
      {
        day: 'Wednesday',
        meals: {
          breakfast: { name: 'Whole Grain Toast with Avocado & Tomato', calories: 340, protein: 10, carbs: 44, fat: 14 },
          lunch: { name: 'Lentil Soup with Crusty Bread', calories: 480, protein: 24, carbs: 68, fat: 10 },
          dinner: { name: 'Chicken Kebabs with Tzatziki', calories: 540, protein: 46, carbs: 32, fat: 22 },
          snack: { name: 'Dates & Pistachio', calories: 260, protein: 6, carbs: 38, fat: 10 },
        },
      },
    ],
    linkedExercises: ['walking', 'swimming'],
  },
  {
    id: 'paleo',
    name: 'Paleo',
    description: 'Ancestral eating pattern focusing on whole foods our paleolithic ancestors consumed.',
    longDescription:
      'The paleo diet is based on foods similar to what was eaten during the Paleolithic era. It typically includes lean meats, fish, fruits, vegetables, nuts, and seeds — foods that could be obtained by hunting and gathering. It limits dairy, legumes, and grains.',
    image: 'https://picsum.photos/seed/paleo-meat/800/500',
    color: '#a16207',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    emoji: '🍖',
    macros: { protein: 30, fat: 40, carbs: 30 },
    targetCalories: 2000,
    benefits: ['Clean eating', 'Reduced inflammation', 'Weight loss', 'Improved blood lipids', 'Stable energy'],
    restrictions: ['Dairy products', 'Grains & legumes', 'Processed foods', 'Refined sugar', 'Salt (limit)'],
    weekPlan: [
      {
        day: 'Monday',
        meals: {
          breakfast: { name: 'Sweet Potato Hash with Eggs', calories: 440, protein: 24, carbs: 42, fat: 18 },
          lunch: { name: 'Turkey & Veggie Collard Wraps', calories: 460, protein: 36, carbs: 22, fat: 24 },
          dinner: { name: 'Grass-Fed Steak with Roasted Veggies', calories: 620, protein: 50, carbs: 28, fat: 32 },
          snack: { name: 'Mixed Berries & Walnuts', calories: 220, protein: 6, carbs: 28, fat: 12 },
        },
      },
      {
        day: 'Tuesday',
        meals: {
          breakfast: { name: 'Coconut Flour Pancakes', calories: 380, protein: 18, carbs: 34, fat: 18 },
          lunch: { name: 'Chicken & Vegetable Soup', calories: 420, protein: 34, carbs: 32, fat: 14 },
          dinner: { name: 'Baked Chicken Thighs with Sweet Potato', calories: 580, protein: 46, carbs: 40, fat: 24 },
          snack: { name: 'Guacamole with Carrot Sticks', calories: 240, protein: 4, carbs: 18, fat: 16 },
        },
      },
      {
        day: 'Wednesday',
        meals: {
          breakfast: { name: 'Almond Butter Banana Smoothie', calories: 360, protein: 14, carbs: 44, fat: 16 },
          lunch: { name: 'Shrimp Avocado Salad', calories: 440, protein: 32, carbs: 18, fat: 28 },
          dinner: { name: 'Pork Ribs with Cauliflower Mash', calories: 600, protein: 48, carbs: 24, fat: 36 },
          snack: { name: 'Apple Slices with Almond Butter', calories: 240, protein: 6, carbs: 28, fat: 12 },
        },
      },
    ],
    linkedExercises: ['strength', 'hiit'],
  },
  {
    id: 'intermittent',
    name: 'Intermittent Fasting',
    description: 'Time-restricted eating pattern cycling between fasting and eating windows.',
    longDescription:
      'Intermittent fasting (IF) is an eating pattern that cycles between periods of fasting and eating. It does not specify which foods to eat but rather when to eat them. Common methods include the 16:8 method (16 hours fasting, 8 hours eating) and the 5:2 method.',
    image: 'https://picsum.photos/seed/intermittent-clock/800/500',
    color: '#8b5cf6',
    bgColor: 'bg-violet-50',
    textColor: 'text-violet-600',
    emoji: '⏰',
    macros: { protein: 25, fat: 35, carbs: 40 },
    targetCalories: 1600,
    benefits: ['Cellular repair (autophagy)', 'Insulin sensitivity', 'Weight loss', 'Mental clarity', 'Longevity'],
    restrictions: ['Eating outside window', 'Caloric drinks when fasting', 'Snacking outside window'],
    weekPlan: [
      {
        day: 'Monday',
        meals: {
          breakfast: { name: 'Break-Fast: Protein Omelette (12pm)', calories: 480, protein: 36, carbs: 12, fat: 32 },
          lunch: { name: 'Large Mediterranean Bowl (3pm)', calories: 540, protein: 28, carbs: 56, fat: 22 },
          dinner: { name: 'Salmon & Roasted Vegetables (7pm)', calories: 520, protein: 42, carbs: 28, fat: 26 },
          snack: { name: 'Greek Yogurt & Berries (6pm)', calories: 220, protein: 14, carbs: 26, fat: 4 },
        },
      },
      {
        day: 'Tuesday',
        meals: {
          breakfast: { name: 'Avocado Egg Toast (12pm)', calories: 440, protein: 24, carbs: 36, fat: 22 },
          lunch: { name: 'Chicken & Quinoa Bowl (3pm)', calories: 520, protein: 38, carbs: 52, fat: 14 },
          dinner: { name: 'Beef & Vegetable Stir-Fry (7pm)', calories: 500, protein: 40, carbs: 36, fat: 20 },
          snack: { name: 'Protein Smoothie (5pm)', calories: 280, protein: 26, carbs: 32, fat: 6 },
        },
      },
      {
        day: 'Wednesday',
        meals: {
          breakfast: { name: 'Cottage Cheese & Fruit Bowl (12pm)', calories: 360, protein: 28, carbs: 40, fat: 8 },
          lunch: { name: 'Turkey Lettuce Wraps (3pm)', calories: 440, protein: 34, carbs: 28, fat: 18 },
          dinner: { name: 'Grilled Chicken with Sweet Potato (7pm)', calories: 540, protein: 46, carbs: 44, fat: 14 },
          snack: { name: 'Mixed Nuts (6pm)', calories: 220, protein: 8, carbs: 10, fat: 18 },
        },
      },
    ],
    linkedExercises: ['cardio', 'walking'],
  },
]
