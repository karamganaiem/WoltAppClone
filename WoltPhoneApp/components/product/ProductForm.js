import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { workspaceStyles as styles } from '../../styles/workspace.styles';
import { PRODUCT_CATEGORIES } from '../../constants/categories';
import CategorySelector from '../common/CategorySelector';
import ImagePickButton from '../common/ImagePickButton';

export default function ProductForm({
  form,
  onChange,
  editing,
  submitting,
  imageSelected,
  onPickImage,
  onSubmit,
  onCancel,
}) {
  return (
    <View style={styles.formCard}>
      <Text style={styles.formTitle}>{editing ? 'Edit Product' : 'Add New Product'}</Text>
      {!editing && (
        <Text style={styles.formSubtitle}>Fill in the details below to add an item to your menu.</Text>
      )}

      <Text style={styles.fieldLabel}>Name</Text>
      <TextInput
        placeholder="Product name"
        style={styles.input}
        value={form.name}
        onChangeText={t => onChange('name', t)}
      />

      <Text style={styles.fieldLabel}>Description</Text>
      <TextInput
        placeholder="Short description"
        style={[styles.input, styles.inputMultiline]}
        value={form.description}
        onChangeText={t => onChange('description', t)}
        multiline
      />

      <Text style={styles.fieldLabel}>Price (₪)</Text>
      <TextInput
        placeholder="0.00"
        keyboardType="numeric"
        style={styles.input}
        value={form.price}
        onChangeText={t => onChange('price', t)}
      />

      <Text style={styles.fieldLabel}>Category</Text>
      <CategorySelector
        categories={PRODUCT_CATEGORIES}
        selected={form.category}
        onSelect={cat => onChange('category', cat)}
      />

      <ImagePickButton
        selected={imageSelected}
        onPress={onPickImage}
        selectedLabel="✓ Image selected"
        defaultLabel="+ Pick product image"
      />

      <View style={styles.rowActions}>
        {editing && (
          <TouchableOpacity style={styles.secondaryButton} onPress={onCancel} disabled={submitting}>
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[editing ? styles.primaryButtonHalf : styles.primaryButton, submitting && { opacity: 0.7 }]}
          onPress={onSubmit}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>{editing ? 'Save Changes' : 'Add Product'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
