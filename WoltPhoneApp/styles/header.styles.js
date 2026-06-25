import { StyleSheet } from 'react-native';
import { COLORS } from './Themes';

export const iconStyles = StyleSheet.create({
  locationDotOuter: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationDotInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
  },
  chevron: {
    width: 6,
    height: 6,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: COLORS.textDark,
    transform: [{ rotate: '45deg' }],
    marginBottom: 3,
  },
  bagContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bagHandle: {
    width: 10,
    height: 8,
    borderWidth: 1.5,
    borderColor: COLORS.textDark,
    borderBottomWidth: 0,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    marginBottom: -2,
    zIndex: 1,
  },
  bagBody: {
    width: 14,
    height: 12,
    borderWidth: 1.5,
    borderColor: COLORS.textDark,
    borderRadius: 2,
  },
});