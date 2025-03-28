import { ButtonSize, ButtonVariant } from '@/interfaces';
import { AppTheme, FONTS, fontSizes } from '@/themes';
import { StyleSheet, TextStyle, ViewStyle } from 'react-native';

export const buttonStyles: Record<
  ButtonVariant,
  Record<string, ViewStyle | TextStyle>
> = {
  primary: StyleSheet.create({
    button: {
      backgroundColor: AppTheme.buttonPrimary,
      color: AppTheme.textSecondary,
    },
    text: {
      color: AppTheme.textSecondary,
    },
  }),
  secondary: StyleSheet.create({
    button: {
      backgroundColor: AppTheme.buttonSecondary,
      color: AppTheme.textPrimary,
    },
    text: {
      color: AppTheme.textPrimary,
    },
  }),
  tertiary: StyleSheet.create({
    button: {
      backgroundColor: 'transparent',
    },
    text: {
      color: AppTheme.textPrimary,
    },
  }),
  quaternary: StyleSheet.create({
    button: {
      alignSelf: 'flex-start',
      backgroundColor: 'transparent',
      borderColor: AppTheme.borderPrimary,
      borderWidth: 1,
    },
    text: {
      color: AppTheme.textPrimary,
    },
  }),
  quinary: {
    button: {
      alignSelf: 'flex-start',
      backgroundColor: 'rgba(255,255,255, 40%)',
      borderRadius: 150,
    },
    text: {},
  },
};

export const disabledButtonStyle: ViewStyle = {
  opacity: 0.8,
};

export const buttonSizes: Record<ButtonSize, Record<string, TextStyle>> = {
  xs: StyleSheet.create({
    button: {
      paddingHorizontal: 22,
      paddingVertical: 4,
    },
    title: {
      fontSize: fontSizes.xs,
      textTransform: 'capitalize',
    },
  }),

  sm: StyleSheet.create({
    button: {
      padding: 10,
    },
    title: {
      fontSize: fontSizes.xs,
    },
  }),

  base: StyleSheet.create({
    button: {
      width: '100%',
      padding: 15,
    },
    title: {
      fontFamily: FONTS.medium,
      fontSize: fontSizes.md,
      textTransform: 'capitalize',
    },
  }),

  md: StyleSheet.create({
    button: {},
    title: {
      fontSize: fontSizes.md,
    },
  }),

  lg: StyleSheet.create({
    button: {},
    title: {
      fontSize: fontSizes.lg,
    },
  }),
};

export const buttonBaseStyles: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 24,
};
