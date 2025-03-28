import { memo, PropsWithChildren } from 'react';
import {
  Text,
  TextProps as TextBaseProps,
  StyleProp,
  TextStyle,
  ColorValue,
} from 'react-native';

// interfaces
import { TextSize, TextVariant } from '@/interfaces';

// styles
import { textSizes, textVariant } from './styles';

type TextProps = PropsWithChildren<TextBaseProps> & {
  variant?: TextVariant;
  size?: TextSize;
  textStyle?: StyleProp<TextStyle>;
  color?: ColorValue;
};

const StyledText = ({
  children,
  style,
  variant = 'default',
  size = 'base',
  color,
  ...props
}: TextProps) => {
  return (
    <Text
      style={[
        textVariant[variant],
        textSizes[size],
        style,
        { ...(color && { color }) },
      ]}
      {...props}>
      {children}
    </Text>
  );
};

export default memo(StyledText);
