import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ReactNode, useState } from 'react';

// Components
import Text from '../Text';

// Themes
import { AppTheme } from '@/themes';

// Interfaces
import { InputVariant } from '@/interfaces';

// Styles
import { inputVariant, styles } from './styles';

type InputFieldProps = {
  placeHolder: string;
  variant?: InputVariant;
  value?: string;
  errorMessages?: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  isError?: boolean;
  onChangeText: (value: string) => void;
  onPress?: () => void;
};

export const InputField = ({
  placeHolder,
  variant = 'default',
  value,
  autoCorrect,
  rightIcon,
  leftIcon,
  secureTextEntry,
  errorMessages,
  isError = false,
  onPress,
  onChangeText,
}: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.formInput}>
      <View style={styles.groupInput}>
        <TextInput
          style={[
            inputVariant[variant],
            {
              borderColor: isFocused
                ? AppTheme.textSecondary
                : AppTheme.textPrimary,
            },
          ]}
          onChangeText={onChangeText}
          value={value}
          placeholder={placeHolder}
          placeholderTextColor={
            variant === 'default'
              ? AppTheme.textBottomTab
              : AppTheme.textSeptenary
          }
          autoCorrect={autoCorrect}
          secureTextEntry={secureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        {rightIcon && (
          <TouchableOpacity style={styles.rightIcon} onPress={onPress}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {isError && (
        <Text variant="error" size="xs">
          {errorMessages}
        </Text>
      )}
    </View>
  );
};
