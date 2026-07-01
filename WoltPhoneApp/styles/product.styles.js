import { StyleSheet, Dimensions } from 'react-native';
import { COLORS, shadow } from './workspace.styles';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export const productStyles = StyleSheet.create({
  sectionHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 12,
    marginTop: 4,
  },
  gridContainer: {
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  productItemCard: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 12,
    ...shadow,
  },
  productSquareThumbnail: {
    width: '100%',
    height: 100,
    backgroundColor: COLORS.borderLight,
  },
  productDetailsBox: {
    padding: 10,
  },
  productTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 2,
  },
  productPriceText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: 4,
  },
  productCategoryChip: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginBottom: 8,
  },
  productActions: {
    flexDirection: 'row',
    gap: 6,
  },
  productActionBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    backgroundColor: COLORS.borderLight,
  },
  productActionBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.text,
  },
  productDeleteBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    backgroundColor: COLORS.dangerLight,
  },
  productDeleteBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.danger,
  },
  emptyMenu: {
    textAlign: 'center',
    paddingVertical: 32,
    fontSize: 14,
    color: COLORS.textMuted,
  },
});
