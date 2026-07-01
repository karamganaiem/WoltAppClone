import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, Image, Modal, TouchableOpacity, Pressable } from 'react-native';
import { ProductCard } from '../components/ProductCard';
import { styles } from '../styles/RestaurantScreen.styles';
import { getRestaurantProducts } from '../services/productService';
import { getRestaurantById } from '../services/restaurantService';

export const RestaurantDetailsScreen = ({ restaurantId }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
  const loadProducts = async () => {
    try {
      const restaurantProducts = await getRestaurantProducts(restaurantId);
      setProducts(restaurantProducts);
      const restaurantData = await getRestaurantById(restaurantId);
      setRestaurant(restaurantData);
    } catch (error) {
      console.error(error);
    }
  };

  if (restaurantId) {
    loadProducts();
  }
}, [restaurantId]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Image
            source={{ uri: restaurant?.image }}
            style={styles.headerImage}
        />
        
        <View style={styles.content}>
          <Text style={styles.restaurantName}>
            {restaurant?.name}
          </Text>
          <Text style={styles.restaurantDescription}>
            {restaurant?.description}
          </Text>
          
          <Text style={styles.sectionTitle}>Menu</Text>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              imageUrl={product.imageUrl}
              onPress={() => setSelectedProduct(product)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Modal Popup */}
      <Modal
        visible={!!selectedProduct}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedProduct(null)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setSelectedProduct(null)} />
        <View style={styles.modalContent}>
          {selectedProduct && (
            <>
              <Image source={{ uri: selectedProduct.imageUrl }} style={styles.modalImage} />
              <Text style={styles.modalName}>{selectedProduct.name}</Text>
              <Text style={styles.modalDescription}>{selectedProduct.description}</Text>
              <Text style={styles.modalPrice}>₪{selectedProduct.price.toFixed(2)}</Text>
              
              <TouchableOpacity style={styles.modalAddButton}>
                <Text style={styles.modalAddButtonText}>Add to Cart</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
};