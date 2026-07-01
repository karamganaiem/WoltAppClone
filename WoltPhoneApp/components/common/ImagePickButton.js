import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { workspaceStyles as styles } from '../../styles/workspace.styles';

export default function ImagePickButton({ selected, onPress, selectedLabel, defaultLabel }) {
  return (
    <TouchableOpacity style={styles.imagePickButton} onPress={onPress}>
      <Text style={styles.imagePickButtonText}>{selected ? selectedLabel : defaultLabel}</Text>
    </TouchableOpacity>
  );
}
