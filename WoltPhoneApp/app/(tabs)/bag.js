import React from 'react';
import { View, Text, ScrollView, TouchableOpacity} from 'react-native';
import { globalStyles as styles } from '../../styles/_layout.styles';
import { useCart } from '../../context/CartContext';
import { bagStyles } from '../../styles/bag.styles';
import { Alert, TouchableOpacity } from 'react-native';
import { createOrder } from '../../services/orderService';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function BagScreen() {
  const {
  cartItems,
  addToCart,
  removeFromCart
} = useCart();
const totalPrice = cartItems.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
const handleCheckout = async () => {
  try {
    const token = await AsyncStorage.getItem('token');
    const user = JSON.parse(await AsyncStorage.getItem('user'));

    const response = await createOrder(
      cartItems,
      token,
      user.id
    );

    if (!response.ok) {
      throw new Error('Checkout failed');
    }

    Alert.alert(
      'Success',
      'Order placed successfully!'
    );

  } catch (error) {
    Alert.alert(
      'Error',
      'Failed to place order.'
    );
  }
};
  return (
  <ScrollView style={bagStyles.container}>
    <Text style={bagStyles.title}>
      Shopping Bag
    </Text>

        {cartItems.map((item) => (
      <View
        key={item.id}
        style={bagStyles.card}
      >
   <Text style={bagStyles.productName}>
  {item.name}
</Text>

<Text style={bagStyles.price}>
  ₪{item.price.toFixed(2)} each
</Text>

<Text style={bagStyles.quantity}>
  Quantity: {item.quantity}
</Text>

<Text style={bagStyles.subtotal}>
  ₪{(item.price * item.quantity).toFixed(2)}
</Text>

<View style={bagStyles.quantityRow}>

  <TouchableOpacity
    style={bagStyles.button}
    onPress={() => removeFromCart(item.id)}
  >
    <Text style={bagStyles.buttonText}>−</Text>
  </TouchableOpacity>

  <Text style={bagStyles.quantityValue}>
    {item.quantity}
  </Text>

  <TouchableOpacity
    style={bagStyles.button}
    onPress={() => addToCart(item)}
  >
    <Text style={bagStyles.buttonText}>+</Text>
  </TouchableOpacity>

</View>
      </View>
    ))}

    <View
      style={{
        marginTop: 20,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#ddd',
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: 'bold',
        }}
      >
        Total: ₪{totalPrice.toFixed(2)}
      </Text>
    </View>

  </ScrollView>
);
}