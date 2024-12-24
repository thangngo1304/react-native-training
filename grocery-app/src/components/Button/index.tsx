import { PropsWithChildren } from 'react';
import { Pressable, PressableProps, Text } from 'react-native';
import { buttonBaseStyles, buttonSizes, buttonStyles } from './styles';
import { ButtonSize, ButtonVariant } from '@/interfaces';

type TButtonProps = PropsWithChildren<PressableProps> & {
  variant?: ButtonVariant;
  sizes?: ButtonSize;
};

export const Button = ({
  variant = 'primary',
  sizes = 'base',
  children,
  ...rest
}: TButtonProps) => {
  return (
    <Pressable
      style={[
        buttonStyles[variant].button,
        buttonBaseStyles,
        buttonSizes[sizes].button,
      ]}
      {...rest}>
      <Text style={[buttonStyles[variant].text, buttonSizes[sizes].title]}>
        {children}
      </Text>
    </Pressable>
  );
};
