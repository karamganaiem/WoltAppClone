import React, { useEffect, useState } from 'react';
import { ScrollView, SafeAreaView, View } from 'react-native';
import { CategorySlider } from '../components/CategorySlider';
import { RestaurantSlider } from '../components/RestaurantSlider';
import { PromoBanner } from '../components/PromoBanner';
import { styles } from '../styles/HomeScreen.styles';
import { getRestaurants } from '../services/restaurantService';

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

export const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
  const loadRestaurants = async () => {
    try {
      const data = await getRestaurants();
      setRestaurants(data);
    } catch (error) {
      console.error(error);
    }
  };

  loadRestaurants();
}, []);

  const activeCategoryName = selectedCategory 
    ? MOCK_CATEGORIES.find(c => c.id === selectedCategory)?.name 
    : null;

  const filteredRestaurants = activeCategoryName
  ? restaurants.filter(r => r.category === activeCategoryName)
  : restaurants;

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
             <RestaurantSlider title="All Restaurants" restaurants={restaurants} />
          )}

          <View style={styles.bottomScrollSpacer} /> 
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};