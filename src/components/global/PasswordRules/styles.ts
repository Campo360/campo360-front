import { StyleSheet } from 'react-native';
import { fonts } from '../../../styles/fonts';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F0F7F1',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  cardTitle: {
    fontFamily: fonts.workSans.bold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#2E7D32',
    marginBottom: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotMet: {
    backgroundColor: '#2E7D32',
  },
  dotUnmet: {
    backgroundColor: '#C8E6C9',
  },
  ruleText: {
    fontFamily: fonts.workSans.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  ruleTextMet: {
    color: '#1B5E20',
  },
  ruleTextUnmet: {
    color: '#4CAF50',
  },
});
