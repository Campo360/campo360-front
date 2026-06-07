import { StyleSheet } from 'react-native'
import { fonts } from '../../styles/fonts'

export const styles = StyleSheet.create({
  wrapper: { gap: 8 },
  label: {
    fontFamily: fonts.workSans.bold,
    fontSize: 10,
    color: '#9E9E8D',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  row: { flexDirection: 'row', gap: 6 },
  scrollContent: { gap: 8 },

  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 99,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE9DA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipFlex: { flex: 1 },
  chipActive: { backgroundColor: '#1E5631', borderColor: '#1E5631' },

  chipLabel: {
    fontFamily: fonts.workSans.medium,
    fontSize: 12,
    color: '#414941',
  },
  chipLabelActive: { color: '#FFFFFF' },
});