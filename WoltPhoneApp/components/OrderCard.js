import React from 'react';
import { View, Text } from 'react-native';
import { orderCardStyles as styles } from '../styles/orderCard.styles';

export default function OrderCard({
  orderNumber,
  date,
  items,
  total,
}) {
  return (
    <View style={styles.card}>

      <View style={styles.header}>
        <Text style={styles.orderTitle}>Order #{orderNumber}</Text>
        <Text style={styles.orderDate}>{date}</Text>
      </View>

        <View style={styles.itemsSection}>
            {items.map((item, index) => (
                <Text key={index} style={styles.item}>
                {item.name} ×{item.quantity}
                </Text>
            ))}
            </View>

      <View style={styles.footer}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalPrice}>{total}</Text>
      </View>

    </View>
  );
}