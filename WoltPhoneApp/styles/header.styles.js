// styles/header.styles.js
import { StyleSheet } from 'react-native';
import { COLORS } from './Themes';

export const iconStyles = StyleSheet.create({
  // Main Top Bar Container Layout
  headerContainer: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: COLORS.background,
  },
  leftProfileButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 16,
  },
  locationText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1c1c1e',
  },
  rightHeaderSpacer: {
    width: 42, // Guarantees geometrical centering for the address text string
  },
  // Tiny vector arrow custom component
  chevron: {
    width: 7,
    height: 7,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: '#1C1C1E',
    transform: [{ rotate: '45deg' }],
    marginLeft: 6,
    marginBottom: 4,
  },
});