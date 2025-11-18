import { StyleSheet } from "react-native"
import { colors } from "../../styles/colors"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.secondary.background,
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
        marginBottom: 32
    },
    logo: {
        width: 250,
        height: 180,
        alignSelf: 'center',
        marginBottom: 20,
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
        paddingBottom: 20,
        paddingVertical: 10,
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
    pickerContainer: {
        width: '100%',
        height: 50,
        backgroundColor: '#FFF',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#D0D0D0',
        justifyContent: 'center',
    },
    picker: {
        fontSize: 15,
        color: '#333',
    },
})