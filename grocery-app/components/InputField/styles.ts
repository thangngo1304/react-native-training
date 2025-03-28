import { InputVariant } from '@/interfaces';
import { AppTheme, FONTS, fontSizes } from '@/themes';
import { StyleSheet, TextStyle } from 'react-native';

export const inputVariant: Record<InputVariant, TextStyle> = StyleSheet.create({
  default: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: AppTheme.textPrimary,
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

export const styles = StyleSheet.create({
  groupInput: {
    position: 'relative',
  },
  formInput: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  rightIcon: {
    position: 'absolute',
    width: 25,
    height: 25,
    top: 15,
    right: 15,
  },
  leftIcon: {
    position: 'absolute',
    width: 24,
    height: 24,
    top: 12,
    left: 24,
  },
});
