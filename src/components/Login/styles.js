import { StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export const styles = StyleSheet.create({
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 80,
        paddingBottom: 24,
    },
    header: {
        marginBottom: 32
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 65,
        fontWeight: 'bold',
        color: colors.primary.dark,
        marginBottom: 8
    },
    subTitle: {
        alignItems: 'center',
        color: colors.neutral.textDark,
        fontSize: 15
    },
    footer: {
        marginTop: 'auto',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: colors.neutral.border,
    },
    footerText: {
        fontSize: 12,
        color: colors.contrast.medium,
        textAlign: 'center',
    }
})