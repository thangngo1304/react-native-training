import { PropsWithChildren } from 'react';
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
} from 'react-native';
import { buttonBaseStyles, buttonSizes, buttonStyles } from './styles';
import { ButtonSize, ButtonVariant } from '@/interfaces';

type ButtonProps = PropsWithChildren<PressableProps> & {
  variant?: ButtonVariant;
  sizes?: ButtonSize;
  isLoading?: boolean;
};

const Button = ({
  variant = 'primary',
  sizes = 'base',
  isLoading,
  children,
  ...rest
}: ButtonProps) => {
  return (
    <Pressable
      style={[
        buttonStyles[variant].button,
        buttonBaseStyles,
        buttonSizes[sizes].button,
      ]}
      {...rest}>
      {!isLoading ? (
        <Text style={[buttonStyles[variant].text, buttonSizes[sizes].title]}>
          {children}
        </Text>
      ) : (
        <ActivityIndicator />
      )}
    </Pressable>
  );
};

export default Button;
