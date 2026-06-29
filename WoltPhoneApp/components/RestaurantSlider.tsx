import React from 'react';
import { View, Text, FlatList, Dimensions } from 'react-native';
import { RestaurantCard } from './RestaurantCard';
import { styles } from '../styles/RestaurantSlider.styles';

interface Restaurant {
  id: string; // React native keys expect strings, Mongoose uses _id which is a string
  name: string;
  description: string;
  category: string;
  image: string; // Ensure your backend sends imageUrl as 'image' or map it in HomeScreen
  distance: number;
}

interface RestaurantSliderProps {
  title: string;
  restaurants: Restaurant[];
}

export const RestaurantSlider: React.FC<RestaurantSliderProps> = ({ title, restaurants }) => {
  const snapInterval = (Dimensions.get('window').width * 0.75) + 16; 

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <FlatList
        data={restaurants}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        snapToInterval={snapInterval}
        decelerationRate="fast"
        renderItem={({ item }) => (
          <RestaurantCard
            name={item.name}
            description={item.description}
            category={item.category}
            image={item.image}
            distance={item.distance}
            onPress={() => console.log(`Maps to restaurant: ${item.id}`)}
          />
        )}
      />
    </View>
  );
};