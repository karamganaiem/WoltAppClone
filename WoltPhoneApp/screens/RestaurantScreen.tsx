import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, Image, Modal, TouchableOpacity, Pressable } from 'react-native';
import { ProductCard } from '../components/ProductCard';
import { styles } from '../styles/RestaurantScreen.styles';

interface Props {
  restaurantId: string;
}

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

const MOCK_PRODUCTS: Product[] = [
  { _id: 'p1', name: 'Classic Burger', description: 'Beef patty, lettuce, tomato', price: 45, imageUrl: 'https://picsum.photos/200' },
  { _id: 'p2', name: 'Cheeseburger', description: 'Beef patty with cheddar cheese', price: 48, imageUrl: 'https://picsum.photos/201' },
];

export const RestaurantDetailsScreen: React.FC<Props> = ({ restaurantId }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    console.log("Loading menu for restaurant ID:", restaurantId);
  }, [restaurantId]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Image source={{ uri: 'https://picsum.photos/800/400' }} style={styles.headerImage} />
        
        <View style={styles.content}>
          <Text style={styles.restaurantName}>Burger Palace</Text>
          <Text style={styles.restaurantDescription}>The best burgers in town since 2026.</Text>
          
          <Text style={styles.sectionTitle}>Menu</Text>
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard 
              key={product._id}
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