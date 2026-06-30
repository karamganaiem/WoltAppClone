import React, { useState } from 'react';
import { ScrollView, SafeAreaView, View } from 'react-native';
import { CategorySlider } from '../components/CategorySlider';
import { RestaurantSlider } from '../components/RestaurantSlider';
import { PromoBanner } from '../components/PromoBanner';
import { styles } from '../styles/HomeScreen.styles';

const MOCK_CATEGORIES = [
  { id: 1, name: "Burgers", icon: "🍔" },
  { id: 2, name: "Sushi", icon: "🍣" },
  { id: 3, name: "Pizza", icon: "🍕" },
  { id: 4, name: "Asian", icon: "🍜" },
  { id: 5, name: "Mexican", icon: "🌮" },
  { id: 6, name: "Desserts", icon: "🍰" },
  { id: 7, name: "Breakfast", icon: "🍳" },
  { id: 8, name: "Vegan", icon: "🌿" },
  { id: 9, name: "Italian", icon: "🍝" },
  { id: 10, name: "Street Food", icon: "🌯" },
  { id: 11, name: "Healthy", icon: "🥗" },
  { id: 12, name: "Indian", icon: "🍛" }
];

const MOCK_RESTAURANTS = [
  { 
    id: '101', 
    name: 'Burger Palace', 
    description: 'Classic American burgers, crispy fries, and milkshakes made fresh daily.',
    category: 'Burgers',
    image: 'https://picsum.photos/400/300', 
    distance: 1.2, 
  },
  { 
    id: '102', 
    name: 'Pizza Flame', 
    description: 'Authentic Neapolitan pizza baked in a traditional wood-fired oven.',
    category: 'Pizza',
    image: 'https://picsum.photos/401/300', 
    distance: 2.5, 
  },
];

export const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const activeCategoryName = selectedCategory 
    ? MOCK_CATEGORIES.find(c => c.id === selectedCategory)?.name 
    : null;

  const filteredRestaurants = activeCategoryName
    ? MOCK_RESTAURANTS.filter(r => r.category === activeCategoryName)
    : MOCK_RESTAURANTS;

  const handleCategorySelect = (id) => {
    setSelectedCategory(prev => prev === id ? null : id);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <PromoBanner 
          source={require('../assets/pizza.jpg')} 
          title="Special Offer" 
          subtitle="Get 20% off your next order!" 
        />
        
        <View style={styles.spacingContainer}>
          <CategorySlider 
            categories={MOCK_CATEGORIES} 
            onSelectCategory={handleCategorySelect} 
            selectedCategoryId={selectedCategory}
          />
          
          <RestaurantSlider 
            title={activeCategoryName ? `${activeCategoryName} Near You` : "Closest to You"} 
            restaurants={filteredRestaurants} 
          />
          
          {!activeCategoryName && (
             <RestaurantSlider title="All Restaurants" restaurants={MOCK_RESTAURANTS} />
          )}

          <View style={styles.bottomScrollSpacer} /> 
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};