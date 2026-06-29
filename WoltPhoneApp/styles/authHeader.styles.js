import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from './Themes';

export default StyleSheet.create({

    container: {
        alignItems: 'center',
        marginBottom: SPACING.xxl,
    },

    logo: {
        fontSize: 40,
        fontWeight: '800',
        color: COLORS.primary,
        letterSpacing: 2,
        marginBottom: SPACING.md,
    },

    title: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.textDark,
        marginBottom: SPACING.sm,
    },

    subtitle: {
        fontSize: 16,
        color: COLORS.textMuted,
        textAlign: 'center',
    }

});