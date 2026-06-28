import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 5,
    width: 84,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 16, // Changed from 30 (circle) to 16 (rounded square)
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  iconContainerSelected: {
    backgroundColor: '#dbeafe',
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  iconText: {
    fontSize: 40,
  },
  title: {
    fontSize: 12,
    fontWeight: '500',
    color: '#374151',
    textAlign: 'center',
  },
  titleSelected: {
    color: '#3b82f6',
    fontWeight: '700',
  },
});