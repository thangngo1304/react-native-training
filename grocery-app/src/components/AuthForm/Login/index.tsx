import { NavigationProp, useNavigation } from '@react-navigation/native';
import { View } from 'react-native';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

// Component
import Text from '@/components/Text';
import { InputController } from '@/components/InputController';
import { Button } from '@/components/Button';
import { NavLink } from '@/components/NavLink';
import { EyeIcon, EyeOffIcon } from '@/components/icons';

// Interface
import { AuthParamList, IAuthParam } from '@/interfaces';

// Constants
import { ERROR_MESSAGES, SCREENS } from '@/constants';

// Style
import { styles } from './styles';

interface AuthFormProps {
  error: string | null;
  isLoading?: boolean;
  onSubmit: (param: IAuthParam) => void;
}

export const LoginForm = ({ error, isLoading, onSubmit }: AuthFormProps) => {
  const { navigate } =
    useNavigation<NavigationProp<AuthParamList, typeof SCREENS.LOGIN>>();
  const { control, handleSubmit, clearErrors } = useForm<IAuthParam>({
    defaultValues: { email: '', password: '' },
  });

  const [isShowPassword, onShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.headerText}>
        <Text variant="title" size="xl">
          Welcome to tradly
        </Text>
        <Text size="sm">Login to your account</Text>
      </View>
      <View style={styles.formInput}>
        <InputController
          placeHolder="Email/Mobile Number"
          control={control}
          name="email"
          clearErrors={clearErrors}
        />
        <InputController
          placeHolder="Password"
          control={control}
          name="password"
          clearErrors={clearErrors}
          autoCorrect={false}
          rightIcon={isShowPassword ? <EyeOffIcon /> : <EyeIcon />}
          secureTextEntry={isShowPassword ? false : true}
          onPress={() => onShowPassword(prev => !prev)}
        />
      </View>
      {error && (
        <Text size="sm" style={styles.error}>
          {ERROR_MESSAGES.AUTH_INCORRECT}
        </Text>
      )}
      <View style={styles.button}>
        <Button
          variant="primary"
          isLoading={isLoading}
          onPress={handleSubmit(onSubmit)}>
          Login
        </Button>
      </View>
      <View style={styles.forgotPassword}>
        <Text size="md">Forgot your password?</Text>
      </View>
      <NavLink
        text="Don’t have an account?"
        link="Sign up"
        onPress={() => navigate(SCREENS.SIGNUP)}
      />
    </View>
  );
};
