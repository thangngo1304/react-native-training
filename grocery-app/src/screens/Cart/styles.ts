import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: AppTheme.backgroundTertiary,
    height: '100%',
    paddingBottom: 80,
  },
  buttonCheckout: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: AppTheme.backgroundPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
});
