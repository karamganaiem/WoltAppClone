import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const workspaceStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', paddingTop: 50 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 16 },
  backButton: { marginRight: 14 },
  backButtonText: { fontSize: 32, color: '#009de0', fontWeight: '300' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#1c1c1e' },
  
  tabsContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#f2f2f7', paddingHorizontal: 16 },
  tab: { paddingVertical: 12, marginRight: 24, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  activeTab: { borderBottomColor: '#009de0' },
  tabText: { fontSize: 16, fontWeight: '600', color: '#8e8e93' },
  activeTabText: { color: '#009de0' },
  
  scrollBody: { padding: 16, paddingBottom: 100 },
  formCard: { backgroundColor: '#f8f9fa', padding: 16, borderRadius: 12, marginBottom: 24, borderWidth: 1, borderColor: '#e5e5ea' },
  formTitle: { fontSize: 18, fontWeight: '700', marginBottom: 14, color: '#1c1c1e' },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d1d1d6', padding: 12, borderRadius: 8, marginBottom: 12, fontSize: 15 },
  
  primaryButton: { backgroundColor: '#009de0', padding: 14, borderRadius: 8, alignItems: 'center' },
  primaryButtonHalf: { backgroundColor: '#009de0', padding: 14, borderRadius: 8, alignItems: 'center', flex: 1 },
  secondaryButton: { backgroundColor: '#e5e5ea', padding: 14, borderRadius: 8, alignItems: 'center', flex: 1, marginRight: 8 },
  secondaryButtonText: { color: '#1c1c1e', fontWeight: '700' },
  buttonText: { color: '#ffffff', fontWeight: '700', fontSize: 15 },
  
  profileCard: { backgroundColor: '#ffffff', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#f2f2f7', marginBottom: 20 },
  bannerImage: { width: '100%', height: 160, backgroundColor: '#f2f2f7' },
  cardPadding: { padding: 16 },
  restaurantName: { fontSize: 22, fontWeight: '800', color: '#1c1c1e', marginBottom: 4 },
  restaurantDesc: { fontSize: 15, color: '#636366', marginBottom: 12 },
  categoryBadge: { alignSelf: 'flex-start', backgroundColor: '#e1f5fe', color: '#0288d1', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 4, fontSize: 12, fontWeight: '700', overflow: 'hidden' },
  editButton: { marginTop: 16, borderWidth: 1, borderColor: '#009de0', padding: 10, borderRadius: 6, alignItems: 'center' },
  editButtonText: { color: '#009de0', fontWeight: '700' },
  
  rowActions: { flexDirection: 'row', marginTop: 8 },
  sectionHeaderTitle: { fontSize: 18, fontWeight: '800', color: '#1c1c1e', marginBottom: 12, marginTop: 10 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  productItemCard: { width: (width - 44) / 2, backgroundColor: '#ffffff', borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#f2f2f7', marginBottom: 14 },
  productSquareThumbnail: { width: '100%', height: 110, backgroundColor: '#f2f2f7' },
  productDetailsBox: { padding: 8 },
  productTitleText: { fontSize: 14, fontWeight: '700', color: '#1c1c1e' },
  productPriceText: { fontSize: 14, fontWeight: '600', color: '#3a3a3c', marginTop: 2 },

  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginTop: 10,
    marginBottom: 5,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 20,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  categoryBadgeUnselected: {
    backgroundColor: '#f0f0f0',
    borderColor: '#e0e0e0',
  },
  categoryBadgeSelected: {
    backgroundColor: '#009de0',
    borderColor: '#009de0',
  },
  categoryText: {
    fontSize: 12,
  },
  categoryTextUnselected: {
    color: '#555',
    fontWeight: '400',
  },
  categoryTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
});