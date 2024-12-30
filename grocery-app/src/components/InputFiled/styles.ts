import { InputVariant } from '@/interfaces';
import { AppTheme, colors, FONTS, fontSizes } from '@/themes';
import { StyleSheet, TextStyle } from 'react-native';

export const inputVariant: Record<InputVariant, TextStyle> = StyleSheet.create({
  default: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: colors.white1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: AppTheme.textPrimary,
    borderRadius: 24,
    fontFamily: FONTS.regular,
    fontSize: 18,
  },
  search: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    paddingLeft: 64,
    color: AppTheme.textQuaternary,
    backgroundColor: AppTheme.backgroundPrimary,
    borderRadius: 24,
    fontFamily: FONTS.regular,
    fontSize: fontSizes.base,
  },
});
