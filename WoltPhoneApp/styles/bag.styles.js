import { StyleSheet } from 'react-native';

export const bagStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },

  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#1D1D1D',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 3,
  },

  productName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1D1D1D',
    marginBottom: 6,
  },

  price: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },

  quantity: {
    fontSize: 16,
    color: '#444',
  },

  subtotal: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '600',
    color: '#009DE0',
  },

  quantityRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 18,
},

  buttonGroup: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 16,
},

  quantityValue: {
    fontSize: 20,
    fontWeight: '600',
    marginHorizontal: 18,
  },

  button: {
  width: 36,
  height: 36,
  borderRadius: 18,
  backgroundColor: '#00C2E8',
  justifyContent: 'center',
  alignItems: 'center',
},

buttonText: {
  color: '#FFFFFF',
  fontSize: 22,
  fontWeight: '700',
},

  totalContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },

  totalText: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1D1D1D',
  },
  checkoutButton: {
  marginTop: 24,
  marginBottom: 30,
  backgroundColor: '#00C2E8',
  borderRadius: 16,
  paddingVertical: 16,
  alignItems: 'center',
  justifyContent: 'center',
},

checkoutButtonText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: '700',
},
});