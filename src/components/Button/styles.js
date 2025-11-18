import { StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 120,
        marginBottom: 1,
        marginTop: 15,
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)'
    },
    buttonPrimary: {
        backgroundColor: colors.primary.main,
    },
    buttonSecondary: {
        backgroundColor: colors.secondary.accent,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.neutral.textLight,
    },
    buttonTextSecondary: {
        color: colors.neutral.textDark,
    },
});