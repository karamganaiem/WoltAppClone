import React from 'react';
import { Text, TextInput } from 'react-native';
import { workspaceStyles as styles } from '../../styles/workspace.styles';
import { RESTAURANT_CATEGORIES } from '../../constants/categories';
import CategorySelector from '../common/CategorySelector';
import ImagePickButton from '../common/ImagePickButton';

export default function RestaurantForm({
  values,
  onChange,
  imageSelected,
  onPickImage,
  imageSelectedLabel,
  imageDefaultLabel,
}) {
  return (
    <>
      <Text style={styles.fieldLabel}>Name</Text>
      <TextInput
        placeholder="Restaurant name"
        style={styles.input}
        value={values.name}
        onChangeText={t => onChange('name', t)}
      />

      <Text style={styles.fieldLabel}>Description</Text>
      <TextInput
        placeholder="Tell customers about your place"
        style={[styles.input, styles.inputMultiline]}
        value={values.description}
        onChangeText={t => onChange('description', t)}
        multiline
      />

      <Text style={styles.fieldLabel}>Location</Text>
      <TextInput
        placeholder="Latitude"
        keyboardType="numeric"
        style={styles.input}
        value={String(values.latitude || '')}
        onChangeText={t => onChange('latitude', t)}
      />
      <TextInput
        placeholder="Longitude"
        keyboardType="numeric"
        style={styles.input}
        value={String(values.longitude || '')}
        onChangeText={t => onChange('longitude', t)}
      />

      <Text style={styles.fieldLabel}>Category</Text>
      <CategorySelector
        categories={RESTAURANT_CATEGORIES}
        selected={values.category}
        onSelect={cat => onChange('category', cat)}
      />

      <ImagePickButton
        selected={imageSelected}
        onPress={onPickImage}
        selectedLabel={imageSelectedLabel}
        defaultLabel={imageDefaultLabel}
      />
    </>
  );
}
