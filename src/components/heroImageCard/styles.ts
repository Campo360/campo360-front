import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
  card: {
    marginHorizontal: 22,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#1C1C13',
  },
  image: {
    borderRadius: 16,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
    gap: 4,
  },
  overlayContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
});