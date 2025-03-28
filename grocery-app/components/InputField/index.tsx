import { TextInput, TouchableOpacity, View } from 'react-native';
import { LegacyRef, ReactNode, useState } from 'react';

// Components
import Text from '../Text';

// Themes
import { AppTheme } from '@/themes';

// Interfaces
import { InputVariant } from '@/interfaces';

// Styles
import { inputVariant, styles } from './styles';
import { EyeIcon, EyeOffIcon } from '../icons';

export type InputFieldProps = {
  placeHolder: string;
  ref?: LegacyRef<TextInput>;
  value?: string;
  variant?: InputVariant;
  errorMessages?: string;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  isError?: boolean;
  onChangeText?: (value: string) => void;
  onPress?: () => void;
  onBlur?: () => void;
  onFocus?: () => void;
  onSubmitEditing?: () => void;
};

const InputField = ({
  placeHolder,
  ref,
  value,
  variant = 'default',
  autoCorrect,
  rightIcon,
  leftIcon,
  secureTextEntry = false,
  errorMessages,
  isError = false,
  onPress,
  onChangeText,
  onBlur,
  onFocus,
  onSubmitEditing,
}: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isShowPassword, setIsShowPassword] = useState(!secureTextEntry);

  const handleFocus = () => {
    onFocus && onFocus();
    setIsFocused(true);
  };

  const handleBlur = () => {
    onBlur && onBlur();
    setIsFocused(false);
  };

  const handleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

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
          ref={ref}
          blurOnSubmit={false}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmitEditing}
          value={value}
          placeholder={placeHolder}
          placeholderTextColor={
            variant === 'default'
              ? AppTheme.textBottomTab
              : AppTheme.textSeptenary
          }
          autoCorrect={autoCorrect}
          secureTextEntry={!isShowPassword}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        {secureTextEntry ? (
          <TouchableOpacity
            style={styles.rightIcon}
            testID="button"
            onPress={handleShowPassword}>
            {isShowPassword ? <EyeIcon /> : <EyeOffIcon />}
          </TouchableOpacity>
        ) : (
          rightIcon && (
            <TouchableOpacity style={styles.rightIcon} onPress={onPress}>
              {rightIcon}
            </TouchableOpacity>
          )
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

export default InputField
