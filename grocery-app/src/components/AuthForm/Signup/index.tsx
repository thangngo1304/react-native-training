import { useCallback, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

// Component
import Text from '@/components/Text';
import { InputField } from '@/components/InputFiled';
import { Button } from '@/components/Button';
import { NavLink } from '@/components/NavLink';
import { EyeIcon, EyeOffIcon } from '@/components/icons';

// Interface
import { AuthParamList, ISignupParam } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';

// Constants
import { AUTH_SCHEMA, REQUIRED_FIELDS_REGISTER, SCREENS } from '@/constants';

// Utils
import { isEnableSubmitButton } from '@/utils';

interface SignupFormProps {
  onSubmit: (param: ISignupParam) => void;
}

export const SignupForm = ({ onSubmit }: SignupFormProps) => {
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

  const [isShowPassword, onShowPassword] = useState(false);
  const [isShowConfirmPassword, onShowConfirmPassword] = useState(false);

  const handleClearErrorMessage = useCallback(
    (
      field: keyof ISignupParam,
      isError: boolean,
      onChange: (value: string) => void,
    ) =>
      (data: string) => {
        isError && clearErrors(field);

        onChange(data);
      },
    [clearErrors],
  );

  const handleSignUp = useCallback(
    (data: ISignupParam) => onSubmit(data),
    [onSubmit],
  );

  const dirtyItems = Object.keys(dirtyFields);

  const enableSubmit: boolean = useMemo(
    () => isEnableSubmitButton(REQUIRED_FIELDS_REGISTER, dirtyItems, errors),
    [dirtyItems, errors],
  );
  const isDisableSubmit = !enableSubmit;

  return (
    <View style={styles.container}>
      <View style={styles.headerText}>
        <Text variant="title" size="xl">
          Welcome to tradly
        </Text>
        <Text size="sm">Signup to your account</Text>
      </View>
      <View style={styles.formInput}>
        <Controller
          control={control}
          rules={AUTH_SCHEMA.NAME}
          name="firstName"
          render={({ field, fieldState: { error } }) => (
            <InputField
              placeHolder="Last name"
              onChangeText={handleClearErrorMessage(
                'firstName',
                !!error,
                field.onChange,
              )}
              isError={!!error}
              errorMessages={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          rules={AUTH_SCHEMA.NAME}
          name="lastName"
          render={({ field, fieldState: { error } }) => (
            <InputField
              placeHolder="Last name"
              onChangeText={handleClearErrorMessage(
                'lastName',
                !!error,
                field.onChange,
              )}
              isError={!!error}
              errorMessages={error?.message}
            />
          )}
        />

        <Controller
          control={control}
          rules={AUTH_SCHEMA.EMAIL}
          name="email"
          render={({ field: { value, onChange }, fieldState: { error } }) => {
            const handleChange = (valueInput: string) => {
              const sanitizedValue = valueInput.trim();

              !!error && clearErrors('email');
              onChange(sanitizedValue);
            };

            return (
              <InputField
                placeHolder="Email/Mobile Number"
                value={value}
                onChangeText={handleChange}
                isError={!!error?.message}
                errorMessages={error?.message}
              />
            );
          }}
        />

        <Controller
          control={control}
          rules={AUTH_SCHEMA.PASSWORD}
          name="password"
          render={({ field, fieldState: { error } }) => (
            <InputField
              placeHolder="Password"
              rightIcon={isShowPassword ? <EyeOffIcon /> : <EyeIcon />}
              onPress={() => onShowPassword(prev => !prev)}
              isError={!!error?.message}
              errorMessages={error?.message}
              {...field}
              onChangeText={handleClearErrorMessage(
                'password',
                !!error,
                field.onChange,
              )}
              autoCorrect={false}
              secureTextEntry={isShowPassword ? false : true}
            />
          )}
        />

        <Controller
          control={control}
          rules={AUTH_SCHEMA.CONFIRM_PASSWORD}
          name="confirmPassword"
          render={({ field, fieldState: { error } }) => (
            <InputField
              placeHolder="Confirm password"
              rightIcon={isShowConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
              onPress={() => onShowConfirmPassword(prev => !prev)}
              isError={!!error?.message}
              errorMessages={error?.message}
              {...field}
              onChangeText={handleClearErrorMessage(
                'confirmPassword',
                !!error,
                field.onChange,
              )}
              autoCorrect={false}
              secureTextEntry={isShowConfirmPassword ? false : true}
            />
          )}
        />
      </View>
      <View style={styles.button}>
        <Button
          onPress={handleSubmit(handleSignUp)}
          variant="primary"
          disabled={isDisableSubmit}>
          Create
        </Button>
      </View>

      <NavLink
        text="Have an account ?"
        link="Sign in"
        onPress={() => navigate(SCREENS.LOGIN)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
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
});
