import { StyleSheet } from 'react-native';
import { COLORS } from './Themes';

export const tabStyles = StyleSheet.create({
  // Transparent overlay layer container bridging buttons together at the bottom
  floatingTabBarContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    gap: 12, // Spaces the bag circle nicely next to search pill
  },

  // Floating Dark Action Capsule (Search)
  floatingSearchPill: {
    flexDirection: 'row',
    backgroundColor: '#1e2022', 
    paddingHorizontal: 24,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  searchIconText: {
    fontSize: 16,
    color: COLORS.textLight,
    marginRight: 8,
  },
  floatingSearchText: {
    color: COLORS.textLight,
    fontWeight: '700',
    fontSize: 16,
  },

  // Floating Dark Round Button (Bag)
  floatingBagCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#1e2022',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  bagIconText: {
    fontSize: 22,
    textAlign: 'center',
  },
});

export const globalStyles = StyleSheet.create({
  centerFallback: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  fallbackText: {
    fontSize: 18,
    color: COLORS.textDark,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});