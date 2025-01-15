import { StyleSheet, View } from 'react-native';

// Components
import { SignupForm } from '@/components';

// Themes
import { styles } from './style';
import { useAuthSignup } from '@/apis';
import { ISignupParam } from '@/interfaces';

export const SignupScreen = () => {
  const { mutate, isPending } = useAuthSignup();

  const handleSubmit = (value: ISignupParam) => {
    mutate(value, {
      onError: err => console.error('Signup faild', err),
    });
  };

  return (
    <View style={styles.container}>
      <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
    </View>
  );
};
