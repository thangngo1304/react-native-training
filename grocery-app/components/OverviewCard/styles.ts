import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  content: {
    backgroundColor: AppTheme.backgroundSecondary,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingTop: 51,
    paddingBottom: 38,
    gap: 18,
  },
  text: {
    textTransform: 'uppercase',
    maxWidth: 200,
  },
});
