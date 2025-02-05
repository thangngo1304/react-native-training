import { useCallback, useMemo, useState } from 'react';
import { Controller, useController, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

// Component
import Text from '@/components/Text';
import { InputField } from '@/components/InputField';
import { Button } from '@/components/Button';
import { NavLink } from '@/components/NavLink';
import { ArrowIcon, EyeIcon, EyeOffIcon } from '@/components/icons';

// Interface
import { AuthParamList, ISignupParam } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';

// Constants
import { AUTH_SCHEMA, REQUIRED_FIELDS_REGISTER, SCREENS } from '@/constants';

// Utils
import { isEnableSubmitButton } from '@/utils';
import { styles } from './styles';

interface SignupFormProps {
  isLoading?: boolean;
  onSubmit: (param: ISignupParam) => void;
}

export const SignupForm = ({ isLoading, onSubmit }: SignupFormProps) => {
  const { navigate } =
    useNavigation<NavigationProp<AuthParamList, typeof SCREENS.SIGNUP>>();

  const {
    control,
    formState: { dirtyFields, errors },
    handleSubmit,
    clearErrors,
  } = useForm<ISignupParam>({
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      confirmPassword: '',
    },
  });

  const { field: firstNameField } = useController({
    name: 'firstName',
    control,
    rules: AUTH_SCHEMA.NAME,
  });

  const { field: lastNameField } = useController({
    name: 'lastName',
    control,
    rules: AUTH_SCHEMA.NAME,
  });

  const { field: emailField } = useController({
    name: 'email',
    control,
    rules: AUTH_SCHEMA.EMAIL,
  });

  const { field: passwordField } = useController({
    name: 'password',
    control,
    rules: AUTH_SCHEMA.PASSWORD,
  });

  const { field: confirmPasswordField } = useController({
    name: 'confirmPassword',
    control,
    rules: AUTH_SCHEMA.CONFIRM_PASSWORD,
  });

  const [isShowPassword, setShowPassword] = useState(false);
  const [isShowConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignUp = useCallback(
    (data: ISignupParam) => onSubmit(data),
    [onSubmit],
  );

  const handleNavigateBack = () => {
    navigate(SCREENS.LOGIN);
  };

  const dirtyItems = Object.keys(dirtyFields);

  const enableSubmit: boolean = useMemo(
    () => isEnableSubmitButton(REQUIRED_FIELDS_REGISTER, dirtyItems, errors),
    [dirtyItems, errors],
  );
  const isDisableSubmit = !enableSubmit;

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handleNavigateBack}
        testID="back-icon"
        style={styles.buttonIcon}>
        <ArrowIcon />
      </Pressable>
      <View style={styles.headerText}>
        <Text variant="title" size="xl">
          Welcome to tradly
        </Text>
        <Text size="sm">Signup to your account</Text>
      </View>
      <View style={styles.formInput}>
        <InputField
          placeHolder="Last name"
          onChangeText={value => {
            firstNameField.onChange(value);
            clearErrors('firstName');
          }}
          isError={!!errors.firstName}
          errorMessages={errors?.firstName?.message}
        />
        <InputField
          placeHolder="Last name"
          onChangeText={value => {
            lastNameField.onChange(value);
            clearErrors('lastName');
          }}
          isError={!!errors.lastName}
          errorMessages={errors?.lastName?.message}
        />
        <InputField
          placeHolder="Email/Mobile Number"
          value={emailField.value.toLowerCase()}
          onChangeText={value => {
            emailField.onChange(value.trim());
            clearErrors('email');
          }}
          isError={!!errors?.email}
          errorMessages={errors?.email?.message}
        />
        <InputField
          placeHolder="Password"
          value={passwordField.value}
          onChangeText={value => {
            passwordField.onChange(value);
            clearErrors('password');
          }}
          rightIcon={isShowPassword ? <EyeOffIcon /> : <EyeIcon />}
          onPress={() => setShowPassword(prev => !prev)}
          isError={!!errors.password}
          errorMessages={errors.password?.message}
          secureTextEntry={!isShowPassword}
          autoCorrect={false}
        />
        <InputField
          placeHolder="Confirm password"
          value={confirmPasswordField.value}
          onChangeText={value => {
            confirmPasswordField.onChange(value);
            clearErrors('confirmPassword');
          }}
          rightIcon={isShowConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
          onPress={() => setShowConfirmPassword(prev => !prev)}
          isError={!!errors.confirmPassword}
          errorMessages={errors.confirmPassword?.message}
          secureTextEntry={!isShowConfirmPassword}
          autoCorrect={false}
        />
      </View>
      <View style={styles.button}>
        <Button
          onPress={handleSubmit(handleSignUp)}
          variant="primary"
          disabled={isDisableSubmit}
          isLoading={isLoading}>
          Create
        </Button>
      </View>

      <NavLink
        text="Have an account?"
        link="Sign in"
        onPress={() => navigate(SCREENS.LOGIN)}
      />
    </View>
  );
};
