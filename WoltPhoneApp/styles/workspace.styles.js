import { StyleSheet, Platform } from 'react-native';

export const COLORS = {
  primary: '#009de0',
  primaryLight: '#e1f5fe',
  background: '#f5f7fa',
  surface: '#ffffff',
  text: '#1c1c1e',
  textSecondary: '#636366',
  textMuted: '#8e8e93',
  border: '#e5e5ea',
  borderLight: '#f2f2f7',
  danger: '#e53935',
  dangerLight: '#ffebee',
  success: '#43a047',
};

export const shadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  android: { elevation: 3 },
});

export const workspaceStyles = StyleSheet.create({
  // --- Screen ---
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 50,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },

  screenHeader: {
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  screenSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 4,
  },

  // --- Toast / message ---
  messageBox: {
    textAlign: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderRadius: 10,
    overflow: 'hidden',
  },
  messageSuccess: {
    backgroundColor: COLORS.success,
    color: '#fff',
  },
  messageError: {
    backgroundColor: COLORS.danger,
    color: '#fff',
  },
  messageText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  loadingHint: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.textMuted,
  },
  emptyHint: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 15,
    color: COLORS.textMuted,
  },

  // --- Tabs ---
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    ...shadow,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: COLORS.primaryLight,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  // --- Forms (shared) ---
  scrollBody: {
    paddingBottom: 24,
  },
  formCard: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    ...shadow,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    color: COLORS.text,
  },
  formSubtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 18,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 15,
    color: COLORS.text,
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryBadgeUnselected: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.border,
  },
  categoryBadgeSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  categoryTextUnselected: {
    color: COLORS.textSecondary,
  },
  categoryTextSelected: {
    color: '#fff',
  },

  imagePickButton: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: COLORS.primaryLight,
  },
  imagePickButtonText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },

  // --- Buttons (shared) ---
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryButtonHalf: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
  },
  secondaryButton: {
    backgroundColor: COLORS.borderLight,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  secondaryButtonText: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 14,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  rowActions: {
    flexDirection: 'row',
    marginTop: 4,
    gap: 8,
  },
});
