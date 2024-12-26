import { AppTheme, colors, FONTS } from '@/themes';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { ReactNode } from 'react';

type TInputField = {
  placeHolder: string;
  value?: string;
  errorMessages?: string;
  rightIcon?: ReactNode;
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
  isError?: boolean;
  onChangeText: (value: string) => void;
  onPress?: () => void;
};

export const InputField = ({
  placeHolder,
  value,
  autoCorrect,
  rightIcon,
  secureTextEntry,
  errorMessages,
  isError = false,
  onPress,
  onChangeText,
}: TInputField) => (
  <View style={styles.formInput}>
    <View style={styles.groupInput}>
      <TextInput
        style={styles.input}
        onChangeText={onChangeText}
        value={value}
        placeholder={placeHolder}
        placeholderTextColor={colors.white1}
        autoCorrect={autoCorrect}
        secureTextEntry={secureTextEntry}
      />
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
  input: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: colors.white1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: AppTheme.textPrimary,
    borderRadius: 24,
    fontFamily: FONTS.regular,
    fontSize: 18,
  },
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
});
