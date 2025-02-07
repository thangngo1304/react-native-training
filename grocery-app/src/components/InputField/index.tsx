import { TextInput, TouchableOpacity, View } from 'react-native';
import { ReactNode, useCallback, useState } from 'react';
import {
  Control,
  FieldValues,
  Path,
  RegisterOptions,
  useController,
  UseFormClearErrors,
} from 'react-hook-form';

// Components
import Text from '../Text';

// Themes
import { AppTheme } from '@/themes';

// Interfaces
import { InputVariant } from '@/interfaces';

// Styles
import { inputVariant, styles } from './styles';

type InputFieldProps<T extends FieldValues, K extends Path<T>> = {
  placeHolder: string;
  name: K;
  control: Control<T>;
  rules?: RegisterOptions<T, K>;
  variant?: InputVariant;
  errorMessages?: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  isError?: boolean;
  onInputChange?: (value: string) => void;
  onPress?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
  clearErrors: UseFormClearErrors<T>;
};

export const InputField = <T extends FieldValues, K extends Path<T>>({
  placeHolder,
  variant = 'default',
  name,
  control,
  rules,
  autoCorrect,
  rightIcon,
  leftIcon,
  secureTextEntry,
  errorMessages,
  isError = false,
  onPress,
  onInputChange,
  onBlur,
  onFocus,
  clearErrors,
}: InputFieldProps<T, K>) => {
  const [isFocused, setIsFocused] = useState(false);

  const {
    field: { value, onChange },
  } = useController({ name, control, rules });

  const handleFocus = () => {
    onFocus && onFocus();
    setIsFocused(true);
  };

  const handleBlur = () => {
    onBlur && onBlur();
    setIsFocused(false);
  };

  const handleInputChange = useCallback(
    (text: string) => {
      onChange(onInputChange?.(text) ?? text);
      clearErrors(name);
    },
    [onChange, onInputChange, clearErrors, name],
  );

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
          onChangeText={handleInputChange}
          value={value}
          placeholder={placeHolder}
          placeholderTextColor={
            variant === 'default'
              ? AppTheme.textBottomTab
              : AppTheme.textSeptenary
          }
          autoCorrect={autoCorrect}
          secureTextEntry={secureTextEntry}
          onFocus={handleFocus}
          onBlur={handleBlur}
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
