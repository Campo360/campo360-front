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
        flex: 1,
        width: 340,
        height: 200,
        marginBottom: 20,
        alignItems: 'center',
        justifyContent: 'center'
    },
    subTitle: {
        color: colors.neutral.textDark,
        fontSize: 15,
        margin: 'auto',
    },
    footer: {
        marginTop: 'auto',
        marginTop: 265,
        paddingVertical: 10,
        borderTopWidth: 1,
        borderTopColor: colors.neutral.border,
    },
    footerText: {
        fontSize: 12,
        color: colors.contrast.medium,
        textAlign: 'center',
    },
    // title: {
    //     fontSize: 65,
    //     fontWeight: 'bold',
    //     color: colors.primary.dark,
    //     marginBottom: 8
    // },
})