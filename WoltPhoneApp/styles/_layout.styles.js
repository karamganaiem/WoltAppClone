import { StyleSheet, Platform } from 'react-native';
import { COLORS } from './Themes';

export const tabStyles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: Platform.OS === 'ios' ? 85 : 75,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    paddingTop: 10,
  },
  tabBarLabelStyle: {
    fontSize: 11,
    fontWeight: '500',
  },
  unicodeIcon: {
    fontSize: 22,
    textAlign: 'center',
  },
});