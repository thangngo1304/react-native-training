import { useCallback, useRef, useState } from 'react';
import {
  GestureResponderEvent,
  Pressable,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useForm } from 'react-hook-form';
import { useSSO } from '@clerk/clerk-expo';
import * as AuthSession from 'expo-auth-session';

// Component
import Text from '@/components/Text';
import InputController from '@/components/InputController';
import Button from '@/components/Button';

// Interface
import { IAuthParam } from '@/interfaces';

// Constants
import { AUTH_SCHEMA, ERROR_MESSAGES, IMAGES, ROUTES } from '@/constants';

// Style
import { router } from 'expo-router';
import { BackIcon, FacebookIcon, GoogleIcon } from '@/components/icons';
import ImageItem from '@/components/ImageItem';

export interface AuthFormProps {
  error: string | null;
  isLoading?: boolean;
  onSubmit: (param: IAuthParam) => void;
}

const LoginForm = ({ error, isLoading, onSubmit }: AuthFormProps) => {
  const { startSSOFlow } = useSSO();
  const passwordRef = useRef<TextInput>(null);
  const [loadingProvider, setLoadingProvider] = useState<
    'facebook' | 'google' | null
  >(null);

  const {
    control,
    formState: { errors },
    handleSubmit,
    clearErrors,
  } = useForm<IAuthParam>({
    defaultValues: { email: '', password: '' },
  });

  const handleNavigate = () => {
    router.push(ROUTES.SIGNUP);
  };
  const handleNavigateBack = () => {
    router.back();
  };

  const handleSocialLogin = async (
    strategy: 'oauth_facebook' | 'oauth_google',
  ) => {
    const provider = strategy === 'oauth_facebook' ? 'facebook' : 'google';
    try {
      setLoadingProvider(provider);
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
        redirectUrl: AuthSession.makeRedirectUri(),
      });

      if (createdSessionId) {
        setActive!({ session: createdSessionId });
      }
    } catch (err) {
      console.error('Social login error:', JSON.stringify(err, null, 2));
    } finally {
      setLoadingProvider(null);
    }
  };

  const onSocialLoginPress = useCallback(
    (strategy: 'oauth_facebook' | 'oauth_google') =>
      (event: GestureResponderEvent) => {
        void handleSocialLogin(strategy);
      },
    [],
  );
  return (
    <View className="w-full h-full justify-between relative">
      <Pressable
        className="w-16 h-16 absolute top-14 left-5 z-10"
        onPress={handleNavigateBack}
      >
        <BackIcon />
      </Pressable>
      <ImageItem
        className="w-full absolute top-0"
        source={IMAGES.backgroundAuthentication}
        resizeMode="cover"
      />
      <View className="w-full pt-32 p-5 items-center justify-center">
        <View className="w-full items-center justify-center mb-10">
          <Text className="mb-8" variant="heading">
            Welcome Back!
          </Text>
          <Button
            className="mb-5"
            disabled={loadingProvider !== null}
            buttonVariant="quaternary"
            textVariant="primary"
            leftIcon={<FacebookIcon />}
            onPress={onSocialLoginPress('oauth_facebook')}
            isLoading={loadingProvider === 'facebook'}
          >
            continue with facebook
          </Button>
          <Button
            className="mb-10"
            disabled={loadingProvider !== null}
            buttonVariant="tertiary"
            textVariant="secondary"
            leftIcon={<GoogleIcon />}
            onPress={onSocialLoginPress('oauth_google')}
            isLoading={loadingProvider === 'google'}
          >
            continue with google
          </Button>
          <Text className="uppercase text-sm" variant="subTitle">
            or log in with email
          </Text>
        </View>
        <View className="w-full gap-4 mb-7">
          <InputController
            placeHolder="Email/Mobile Number"
            control={control}
            name="email"
            clearErrors={clearErrors}
            rules={AUTH_SCHEMA.EMAIL}
            isError={!!errors?.email}
            errorMessages={errors?.email?.message}
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <InputController
            placeHolder="Password"
            control={control}
            name="password"
            clearErrors={clearErrors}
            autoCorrect={false}
            rules={AUTH_SCHEMA.PASSWORD}
            isError={!!errors.password}
            errorMessages={errors.password?.message}
            secureTextEntry
            ref={passwordRef}
          />
        </View>
        <View className="w-full justify-center items-center relative">
          {error && (
            <Text className="text-sm text-red-500 absolute -top-6">
              {ERROR_MESSAGES.AUTH_INCORRECT}
            </Text>
          )}
          <Button
            className="mb-5"
            disabled={isLoading}
            buttonVariant="primary"
            textVariant="primary"
            onPress={handleSubmit(onSubmit)}
            isLoading={isLoading}
          >
            log in
          </Button>
          <Text className="!text-primary-color font-medium" variant="subTitle">
            Forgot Password?
          </Text>
        </View>
      </View>
      <View className="flex-row gap-1 items-center justify-center pb-12">
        <Text className="font-medium uppercase" variant="subTitle">
          you don't have an account?
        </Text>
        <TouchableOpacity onPress={handleNavigate}>
          <Text
            className="uppercase text-tertiary-color font-medium"
            variant="subTitle"
          >
            sign up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginForm;
