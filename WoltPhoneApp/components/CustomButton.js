import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { buttonStyles as styles } from '../styles/button.styles';

export default function CustomButton({ title, onPress, variant = 'primary' }) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity 
      onPress={onPress}
      style={[
        styles.button, 
        isPrimary ? styles.btnPrimary : styles.btnSecondary
      ]}
    >
      <Text style={[
        styles.btnText, 
        isPrimary ? styles.textPrimary : styles.textSecondary
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}