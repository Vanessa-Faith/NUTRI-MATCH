// Mock nutrition data   
export const mockRecommendations = {  // Mock recommendations based on symptoms/goals
  fatigue: [
    {
      name: 'Spinach and Quinoa Power Bowl',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      calories: 350,
      ingredients: ['Quinoa', 'Fresh spinach', 'Chickpeas', 'Avocado', 'Lemon dressing'],
      description: 'Rich in iron and plant-based protein to combat fatigue'
    },
    {
      name: 'Energy Smoothie Bowl',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400',
      calories: 280,
      ingredients: ['Banana', 'Berries', 'Almond butter', 'Oats', 'Chia seeds'],
      description: 'Packed with complex carbs and healthy fats for sustained energy'
    },
    {
      name: 'Salmon with Sweet Potato',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
      calories: 420,
      ingredients: ['Wild salmon', 'Sweet potato', 'Broccoli', 'Olive oil', 'Garlic'],
      description: 'Omega-3s and vitamin B12 for energy production'
    }
  ],
  stress: [
    {
      name: 'Chamomile Tea with Honey',
      image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
      calories: 45,
      ingredients: ['Chamomile tea', 'Raw honey', 'Lemon slice'],
      description: 'Natural relaxant with calming properties'
    },
    {
      name: 'Dark Chocolate Avocado Mousse',
      image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400',
      calories: 210,
      ingredients: ['Avocado', 'Dark chocolate', 'Maple syrup', 'Vanilla', 'Sea salt'],
      description: 'Rich in magnesium to help reduce stress hormones'
    },
    {
      name: 'Blueberry Walnut Salad',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
      calories: 195,
      ingredients: ['Mixed greens', 'Blueberries', 'Walnuts', 'Feta cheese', 'Balsamic vinegar'],
      description: 'Antioxidants and omega-3s support brain health'
    }
  ],
  'weight loss': [
    {
      name: 'Grilled Chicken Buddha Bowl',
      image: 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=400',
      calories: 380,
      ingredients: ['Grilled chicken', 'Brown rice', 'Kale', 'Cherry tomatoes', 'Tahini'],
      description: 'High protein, balanced nutrients for healthy weight loss'
    },
    {
      name: 'Zucchini Noodles with Pesto',
      image: 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=400',
      calories: 245,
      ingredients: ['Zucchini noodles', 'Homemade pesto', 'Cherry tomatoes', 'Pine nuts'],
      description: 'Low-calorie, nutrient-dense alternative to pasta'
    },
    {
      name: 'Berry Protein Smoothie',
      image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400',
      calories: 220,
      ingredients: ['Mixed berries', 'Greek yogurt', 'Protein powder', 'Spinach', 'Almond milk'],
      description: 'High protein breakfast to keep you full longer'
    }
  ],
  'muscle gain': [
    {
      name: 'High-Protein Chicken Bowl',
      image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400',
      calories: 520,
      ingredients: ['Chicken breast', 'Brown rice', 'Black beans', 'Eggs', 'Vegetables'],
      description: 'Complete protein and complex carbs for muscle building'
    },
    {
      name: 'Greek Yogurt Parfait',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
      calories: 340,
      ingredients: ['Greek yogurt', 'Granola', 'Mixed berries', 'Honey', 'Almonds'],
      description: 'Protein-rich snack perfect post-workout'
    },
    {
      name: 'Beef and Vegetable Stir-Fry',
      image: 'https://images.unsplash.com/photo-1603073163308-9a0e53c0bf8f?w=400',
      calories: 480,
      ingredients: ['Lean beef', 'Bell peppers', 'Broccoli', 'Soy sauce', 'Ginger'],
      description: 'High-quality protein and iron for muscle recovery'
    }
  ],
  skin: [
    {
      name: 'Vitamin C Citrus Salad',
image: 'https://images.unsplash.com/photo-1589621316382-008455b857cd?w=400',
      calories: 160,
      ingredients: ['Orange segments', 'Grapefruit', 'Spinach', 'Pumpkin seeds', 'Mint'],
      description: 'Vitamin C boosts collagen production for healthy skin'
    },
    {
      name: 'Avocado Toast with Tomatoes',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400',
      calories: 295,
      ingredients: ['Whole grain bread', 'Avocado', 'Cherry tomatoes', 'Olive oil', 'Seeds'],
      description: 'Healthy fats and antioxidants for glowing skin'
    },
    {
      name: 'Wild Salmon Poke Bowl',
      image: 'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=400',
      calories: 410,
      ingredients: ['Fresh salmon', 'Cucumber', 'Edamame', 'Seaweed', 'Sesame'],
      description: 'Omega-3 fatty acids reduce inflammation and improve skin'
    }
  ],
  default: [
    {
      name: 'Mediterranean Quinoa Bowl',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      calories: 365,
      ingredients: ['Quinoa', 'Chickpeas', 'Cucumber', 'Tomatoes', 'Feta', 'Olives'],
      description: 'Balanced meal with protein, healthy fats, and complex carbs'
    },
    {
      name: 'Green Goddess Smoothie',
      image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400',
      calories: 185,
      ingredients: ['Spinach', 'Banana', 'Mango', 'Coconut water', 'Lime'],
      description: 'Nutrient-dense drink packed with vitamins and minerals'
    },
    {
      name: 'Roasted Veggie Buddha Bowl',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
      calories: 320,
      ingredients: ['Sweet potato', 'Chickpeas', 'Kale', 'Tahini', 'Quinoa'],
      description: 'Plant-based complete meal with fiber and protein'
    }
  ]
};

export const healthTips = [
  {
    icon: '💧',
    title: 'Stay Hydrated',
    tip: 'Drink 8 glasses of water daily to maintain optimal body function'
  },
  {
    icon: '🥗',
    title: 'Eat Colorful Foods',
    tip: 'Include a rainbow of fruits and vegetables for diverse nutrients'
  },
  {
    icon: '😴',
    title: 'Prioritize Sleep',
    tip: 'Aim for 7-9 hours of quality sleep each night for better health'
  },
  {
    icon: '🚶',
    title: 'Move Regularly',
    tip: 'Take short walks throughout the day to boost circulation and energy'
  },
  {
    icon: '🧘',
    title: 'Manage Stress',
    tip: 'Practice mindfulness or meditation for 10 minutes daily'
  },
  {
    icon: '🥜',
    title: 'Include Healthy Fats',
    tip: 'Add nuts, avocados, and olive oil for heart and brain health'
  }
];

export const getRecommendations = (input) => {
  const lowerInput = input.toLowerCase();
  
  if (lowerInput.includes('tired') || lowerInput.includes('fatigue') || lowerInput.includes('energy')) {
    return mockRecommendations.fatigue;
  }
  if (lowerInput.includes('stress') || lowerInput.includes('anxiety') || lowerInput.includes('calm')) {
    return mockRecommendations.stress;
  }
  if (lowerInput.includes('weight loss') || lowerInput.includes('lose weight') || lowerInput.includes('diet')) {
    return mockRecommendations['weight loss'];
  }
  if (lowerInput.includes('muscle') || lowerInput.includes('gain') || lowerInput.includes('bulk')) {
    return mockRecommendations['muscle gain'];
  }
  if (lowerInput.includes('skin') || lowerInput.includes('acne') || lowerInput.includes('glow')) {
    return mockRecommendations.skin;
  }
  
  return mockRecommendations.default; 

};
