import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from './Themes';

export const discoveryStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    paddingTop: SPACING.md,
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    gap: SPACING.sm,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  bagButton: {
    backgroundColor: COLORS.surface,
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  mapGraphic: {
    fontSize: 60,
    marginBottom: SPACING.sm,
  },
  titleText: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textDark,
    textAlign: 'center',
    marginVertical: SPACING.md,
  },
  subtitleText: {
    fontSize: 15,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.xxl,
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: SPACING.xs,
  },
});

// --- Simple Global View Clean Fallbacks ---
export const globalStyles = StyleSheet.create({
  centerFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  fallbackText: {
    fontSize: 16,
    color: COLORS.textDark,
    fontWeight: '500',
  },
});