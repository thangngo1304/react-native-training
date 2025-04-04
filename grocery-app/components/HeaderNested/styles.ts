import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundBody,
    paddingHorizontal: 16,
    paddingVertical: 32,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  buttonIcon: {
    position: 'absolute',
    top: 30,
    left: 16,
  },
});
