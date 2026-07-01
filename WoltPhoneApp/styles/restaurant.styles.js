import { StyleSheet } from 'react-native';
import { COLORS, shadow } from './workspace.styles';

export const restaurantStyles = StyleSheet.create({
  profileCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: 8,
    ...shadow,
  },
  bannerImage: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.borderLight,
  },
  cardPadding: {
    padding: 20,
  },
  restaurantName: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 4,
    marginBottom: 6,
  },
  restaurantDesc: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 8,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 10,
  },
  categoryPillText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  actionButtonText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  dangerButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.danger,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: COLORS.dangerLight,
  },
  dangerButtonText: {
    color: COLORS.danger,
    fontWeight: '700',
    fontSize: 13,
  },
});
