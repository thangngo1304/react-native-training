import Toast from 'react-native-toast-message';
import { View } from 'react-native';

// Apis
import { useAuthSignup, useCreateCart } from '@/apis';

// Constants
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';

// Components
import { SignupForm } from '@/components';

// Interface
import { ISignupParam } from '@/interfaces';

// Styles
import { styles } from './styles';

export const SignupScreen = () => {
  const { mutateAsync: createUser, isPending } = useAuthSignup();
  const { mutateAsync: createCart } = useCreateCart();

  const handleSubmit = async (value: ISignupParam) => {
    try {
      const response = await createUser(value);

      await createCart({
        cartItems: [],
        userId: response.user.id!,
        token: response.accessToken,
      });
    } catch (error) {
      console.log('signup fail', error);
    }
  };

  return (
    <View style={styles.container}>
      <SignupForm onSubmit={handleSubmit} isLoading={isPending} />
    </View>
  );
};
