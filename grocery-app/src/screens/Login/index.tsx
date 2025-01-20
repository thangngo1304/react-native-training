import { useCallback } from 'react';
// import Config from 'react-native-config';
import { StyleSheet, View } from 'react-native';

// Apis
import { useAuthLogin } from '@/apis';

// Components
import { LoginForm } from '@/components';

// Interfaces
import { IAuthParam } from '@/interfaces';

// Style
import { styles } from './styles';

export const LoginScreen = () => {
  const { mutate, isPending, error } = useAuthLogin();

  const handleSubmit = (param: IAuthParam) => {
    mutate(param, {
      onError: err => console.error('Login fail', err),
    });
  };

  return (
    <View style={styles.container}>
      <LoginForm onSubmit={handleSubmit} error={error} isLoading={isPending} />
    </View>
  );
};
