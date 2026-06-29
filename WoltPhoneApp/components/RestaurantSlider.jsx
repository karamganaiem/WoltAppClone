import React from 'react';
import { View, Text, FlatList, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { RestaurantCard } from './RestaurantCard';
import { styles } from '../styles/RestaurantSlider.styles';

export const RestaurantSlider = ({ title, restaurants }) => {
  const router = useRouter();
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
            onPress={() => router.push(`/restaurant/${item.id}`)}
          />
        )}
      />
    </View>
  );
};