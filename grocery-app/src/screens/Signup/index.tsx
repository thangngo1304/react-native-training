import { StyleSheet, View } from 'react-native';

// Apis
import { useAuthSignup } from '@/apis';

// Components
import { SignupForm } from '@/components';

// Themes
import { styles } from './styles';

// Interface
import { ISignupParam } from '@/interfaces';

export const SignupScreen = () => {
  const { mutate, isPending } = useAuthSignup();

  const handleSubmit = (value: ISignupParam) => {
    mutate(value);
  };

  return (
    <View style={styles.container}>
      <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
    </View>
  );
};
