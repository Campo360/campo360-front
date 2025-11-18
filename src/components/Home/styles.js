import { StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.secondary.background,
    },
    header: {
        marginBottom: 32
    },
    contentContainer: {
        flex: 1,
        backgroundColor: colors.secondary.background,
    },
    content: {
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 10,
    },
    header: {
        marginBottom: 32,
    },
    logo: {
        width: 250,
        height: 180,
        alignSelf: 'center',
        marginBottom: 20,
    },
    title: {
        color: colors.primary.dark,
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 5,
    },
    subTitle: {
        color: colors.neutral.textDark,
        fontSize: 15,
        textAlign: 'center',
        marginTop: 5,
    },
    footer: {
        width: '90%',
        alignSelf: 'center',
        paddingBottom: 50,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: colors.neutral.border,
        backgroundColor: colors.secondary.background,
    },
    footerText: {
        fontSize: 12,
        color: colors.contrast.medium,
        textAlign: 'center',
    },
    input: {
        width: '100%',
        height: 50,
        backgroundColor: '#FFF',
        borderRadius: 8,
        paddingHorizontal: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#DDD',
    },
})