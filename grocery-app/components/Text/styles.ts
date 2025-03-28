import { TextSize, TextVariant } from '@/interfaces';
import { AppTheme, FONTS, fontSizes, lineHeights } from '@/themes';
import { StyleSheet, TextStyle } from 'react-native';

export const textVariant: Record<TextVariant, TextStyle> = StyleSheet.create({
  heading: {
    fontFamily: FONTS.bold,
    color: AppTheme.textPrimary,
  },
  title: {
    fontFamily: FONTS.medium,
    color: AppTheme.textPrimary,
  },
  error: {
    fontFamily: FONTS.regular,
    color: AppTheme.textError,
  },
  default: {
    fontFamily: FONTS.regular,
    color: AppTheme.textPrimary,
  },
});

export const textSizes: Record<TextSize, TextStyle> = StyleSheet.create({
  base: {
    fontSize: fontSizes.base,
    lineHeight: lineHeights.base,
  },

  xs: {
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.xs,
  },

  sm: {
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.md,
  },

  md: {
    fontSize: fontSizes.md,
    lineHeight: lineHeights.md,
  },

  lg: {
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
  },

  xl: {
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
  },
});
