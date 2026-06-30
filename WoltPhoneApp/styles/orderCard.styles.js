import { StyleSheet } from 'react-native';

export const orderCardStyles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 14,
    padding: 16,
    elevation: 2,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  orderTitle: {
    fontSize: 18,
    fontWeight: '700',
  },

  orderDate: {
    color: '#666',
  },

  itemsSection: {
    gap: 8,
    marginBottom: 16,
  },

  item: {
    fontSize: 15,
    color: '#444',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#ECECEC',
    paddingTop: 12,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
  },

  totalPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
});