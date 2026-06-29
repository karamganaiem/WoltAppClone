import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Existing Screen Styles
  container: { 
    flex: 1, 
    backgroundColor: '#f9fafb' 
  },
  headerImage: { 
    width: '100%', 
    height: 200 
  },
  content: { 
    padding: 16 
  },
  restaurantName: { 
    fontSize: 24, 
    fontWeight: '800', 
    marginBottom: 4 
  },
  restaurantDescription: { 
    fontSize: 14, 
    color: '#4b5563', 
    marginBottom: 20 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginBottom: 12 
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  modalImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  modalName: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  modalPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#009473',
    marginBottom: 20,
  },
  modalAddButton: {
    backgroundColor: '#009de0',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalAddButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});