import { useCallback } from 'react';
// import Config from 'react-native-config';
import { StyleSheet, View } from 'react-native';

// Components
import { LoginForm } from '@/components';

// Interfaces
import { IAuthParam } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';
import { useAuthCtx } from '@/context';
import { styles } from './style';

export const LoginScreen = () => {
  const { login, errorMessage } = useAuthCtx();

  const handleSubmit = useCallback((param: IAuthParam) => {
    login(param);
  }, []);

  return (
    <View style={styles.container}>
      <LoginForm onSubmit={handleSubmit} error={errorMessage} />
    </View>
  );
};
