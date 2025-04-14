import { AppTheme, FONTS, fontSizes } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  headerText: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 66,
    marginBottom: 45,
  },
  formInput: {
    width: '100%',
    paddingHorizontal: 32,
    gap: 16,
    marginBottom: 38,
  },
  button: {
    width: '100%',
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  forgotPassword: {
    marginBottom: 46,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    fontSize: 16,
    color: AppTheme.textError,
    marginLeft: 15,
  },
  link: {
    fontSize: fontSizes.md,
    color: AppTheme.textPrimary,
    fontFamily: FONTS.bold,
  },
});
