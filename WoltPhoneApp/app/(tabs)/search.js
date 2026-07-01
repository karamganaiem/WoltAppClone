import React, { useState, useEffect } from 'react';
import { View, TextInput, SectionList, Text, ActivityIndicator } from 'react-native';
import { RestaurantCard } from '../../components/RestaurantCard';
import { ProductCard } from '../../components/ProductCard';
import { styles } from '../../styles/SearchScreen.styles';
import { API_URL } from '../../config/api';
import { BACKEND_URL } from '../../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';


export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (query.trim().length === 0) {
      setResults([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const encodedQuery = encodeURIComponent(query.trim());

        const token = await AsyncStorage.getItem('token');

        console.log('Searching URL:', `${API_URL}/search/${encodedQuery}`);

        const response = await fetch(`${API_URL}/search/${encodedQuery}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
        });

          console.log('Status:', response.status);
        const data = await response.json();
        console.log(data.products[0]);
        const restaurants = data.restaurants.map((restaurant) => ({
          ...restaurant,
          image: restaurant.imageUrl
            ? `${BACKEND_URL}/${restaurant.imageUrl.replace(/\\/g, '/')}`
            : 'https://picsum.photos/400/300',
        }));

        const products = data.products.map((product) => ({
          ...product,
          imageUrl: product.imageUrl
            ? `${BACKEND_URL}/${product.imageUrl.replace(/\\/g, '/')}`
            : 'https://picsum.photos/200',
        }));
        
        const formattedSections = [];
        
        if (restaurants.length > 0) {
          formattedSections.push({
            title: 'Restaurants',
            data: restaurants,
            type: 'restaurant'
          });
        }

        if (products.length > 0) {
          formattedSections.push({
            title: 'Products',
            data: products,
            type: 'product'
          });
        }
        
        setResults(formattedSections);
      } catch (error) {
        console.error("Search execution failed:", error);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search for food or restaurants..."
        value={query}
        onChangeText={setQuery}
        autoFocus
      />
      
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <SectionList
          sections={results}
          keyExtractor={(item) => item._id}
          renderSectionHeader={({ section: { title } }) => (
            <Text style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 10 }}>
              {title}
            </Text>
          )}
          renderItem={({ item, section }) => {
            if (section.type === 'restaurant') {
              return (
                <RestaurantCard
                  name={item.name}
                  description={item.description}
                  category={item.category || 'General'}
                  image={item.image}
                  distance={item.distance || 0}
                  onPress={() => router.push(`/restaurant/${item.restaurantId}`)}
                />
              );
            } else {
              return (
                <ProductCard
                  name={item.name}
                  description={item.description}
                  price={item.price || 0}
                  imageUrl={item.image || item.imageUrl}
                  onPress={() => router.push(`/restaurant/${item.restaurantId}`)}
                />
              );
            }
          }}
          ListEmptyComponent={query && !loading ? <Text>No matches found.</Text> : null}
        />
      )}
    </View>
  );
}