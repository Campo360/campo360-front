import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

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
});
