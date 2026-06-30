import React, { useState, useEffect } from 'react';
import { View, TextInput, SectionList, Text, ActivityIndicator } from 'react-native';
import { RestaurantCard } from '../../components/RestaurantCard';
import { ProductCard } from '../../components/ProductCard';
import { styles } from '../../styles/SearchScreen.styles';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.trim().length === 0) {
      setResults([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://10.0.2.2:5000/api/search/${query}`);
        const data = await response.json();
        
        const formattedSections = [];
        
        if (data.restaurants && data.restaurants.length > 0) {
          formattedSections.push({ 
            title: 'Restaurants', 
            data: data.restaurants, 
            type: 'restaurant' 
          });
        }
        
        if (data.products && data.products.length > 0) {
          formattedSections.push({ 
            title: 'Products', 
            data: data.products, 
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
                  onPress={() => console.log('Navigate to restaurant:', item._id)}
                />
              );
            } else {
              return (
                <ProductCard
                  name={item.name}
                  description={item.description}
                  price={item.price || 0}
                  imageUrl={item.image || item.imageUrl}
                  onPress={() => console.log('Open product modal:', item._id)}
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