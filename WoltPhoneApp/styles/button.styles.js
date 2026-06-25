import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from './Themes';

export const buttonStyles = StyleSheet.create({
  button: {
    width: '100%',
    paddingVertical: SPACING.lg,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: SPACING.sm,
  },
  btnPrimary: {
    backgroundColor: COLORS.primary,
  },
  btnSecondary: {
    backgroundColor: COLORS.secondary,
  },
  btnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  textPrimary: {
    color: COLORS.textLight,
  },
  textSecondary: {
    color: COLORS.primary,
  },
});