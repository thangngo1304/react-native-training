import { AppTheme } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    position: 'relative',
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
  error: {
    fontSize: 16,
    color: AppTheme.textError,
    marginLeft: 15,
  },
  buttonIcon: {
    position: 'absolute',
    width: 30,
    height: 30,
    top: 50,
    left: 16,
  },
});
