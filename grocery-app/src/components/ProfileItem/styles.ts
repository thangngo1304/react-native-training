import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundPrimary,
    borderBottomWidth: 1,
    borderColor: AppTheme.borderSecondary,
    paddingVertical: 10,
    marginBottom: 10,
  },
});
