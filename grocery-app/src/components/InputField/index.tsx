import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ReactNode } from 'react';

// Components
import Text from '../Text';

// Themes
import { AppTheme } from '@/themes';

// Interfaces
import { InputVariant } from '@/interfaces';

// Styles
import { inputVariant } from './styles';

type TInputField = {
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
}: TInputField) => (
  <View style={styles.formInput}>
    <View style={styles.groupInput}>
      <TextInput
        style={[inputVariant[variant]]}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeHolder}
        placeholderTextColor={
          variant === 'default' ? AppTheme.textPrimary : AppTheme.textSeptenary
        }
        autoCorrect={autoCorrect}
        secureTextEntry={secureTextEntry}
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

const styles = StyleSheet.create({
  groupInput: {
    position: 'relative',
  },
  formInput: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  rightIcon: {
    position: 'absolute',
    width: 25,
    height: 25,
    top: 15,
    right: 15,
  },
  leftIcon: {
    position: 'absolute',
    width: 24,
    height: 24,
    top: 12,
    left: 24,
  },
});
