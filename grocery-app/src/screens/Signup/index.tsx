import { StyleSheet, View } from 'react-native';

// Components
import { SignupForm } from '@/components';

// Themes
import { styles } from './style';
import { useAuthSignup, useCreateCart } from '@/apis';
import { ISignupParam } from '@/interfaces';
import { userStore } from '@/store';

export const SignupScreen = () => {
  const { mutate, isPending } = useAuthSignup();
  const { mutate: createCart } = useCreateCart();

  const handleSubmit = (value: ISignupParam) => {
    mutate(value, {
      onSuccess: () => {
        const userId = userStore.getState().id;
        createCart({ cartItems: [], userId });
      },
      onError: err => {
        console.error('Signup failed:', err);
      },
    });
  };

  return (
    <View style={styles.container}>
      <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
    </View>
  );
};
