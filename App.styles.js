import { StyleSheet } from "react-native";
import { colors } from "./src/styles/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.secondary.background,
    },
    ScrollView: {
        flexGrow: 1,
    },
})