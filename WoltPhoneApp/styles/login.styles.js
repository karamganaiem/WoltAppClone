import { StyleSheet } from 'react-native';
import { COLORS, SPACING } from './Themes';

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        paddingHorizontal: SPACING.xl,
    },

    card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: SPACING.xl,
    shadowColor: '#000',
    shadowOffset: {
        width: 0,
        height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    },

    form: {
        marginTop: 32,
    },

    input: {
        height: 56,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 16,
        paddingHorizontal: 18,
        marginBottom: 16,
        fontSize: 16,
        backgroundColor: COLORS.surface,
    },

    loginButton: {
        height: 56,
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
    },

    loginButtonText: {
        color: COLORS.textLight,
        fontSize: 18,
        fontWeight: '700',
    },

    registerText: {
        marginTop: 24,
        textAlign: 'center',
        color: COLORS.primary,
        fontWeight: '600',
        fontSize: 15,
    },

    errorContainer: {
    marginTop: 16,
    marginBottom: 8,
    },

    errorText: {
    color: '#E53935',
    fontSize: 14,
    marginBottom: 4,
    textAlign: 'center',
    },

});