import { StyleSheet } from 'react-native';
import { fonts } from '../../../styles/fonts';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: 56,
    borderRadius: 30,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: fonts.manrope.extraBold,
    fontSize: 16,
    lineHeight: 24,
    color: '#FFFFFF',
  },
});
