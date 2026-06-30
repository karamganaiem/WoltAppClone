import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import OrderCard from '../components/OrderCard';
import { getOrders } from '../services/orderService';

export default function OrdersScreen() {
    const [orders, setOrders] = useState([]);
    useEffect(() => {
        const loadOrders = async () => {
            try {
            const token = await AsyncStorage.getItem('token');
            const user = JSON.parse(
                await AsyncStorage.getItem('user_session')
            );

            console.log('TOKEN:', token);
            console.log('USER:', user);

            const data = await getOrders(token, user._id);

            console.log(JSON.stringify(data, null, 2));

            setOrders(data);
            } catch (error) {
            console.error('Failed to load orders:', error);
            }
        };

        loadOrders();
        }, []);

  return (
  <ScrollView showsVerticalScrollIndicator={false}>

    {orders.length === 0 ? (

      <View
        style={{
          marginTop: 80,
          alignItems: 'center',
          paddingHorizontal: 30,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: 'bold',
            marginBottom: 10,
          }}
        >
          No orders yet
        </Text>

        <Text
          style={{
            textAlign: 'center',
            color: '#666',
            fontSize: 16,
          }}
        >
          Your previous orders will appear here after you complete your first checkout.
        </Text>
      </View>

    ) : (

      orders.map((order) => (
        <OrderCard
          key={order._id}
          orderNumber={order._id.slice(-6)}
          date={new Date(order.createdAt).toLocaleDateString()}
          items={order.items}
          total={`₪${order.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          )}`}
        />
      ))

    )}

  </ScrollView>
);
}