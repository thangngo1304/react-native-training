import { AppTheme, colors, FONTS } from '@/themes';
import { StyleSheet, TextInput } from 'react-native';

type TInputField = {
  placeHolder: string;
  value: string;
  onChangeText: (value: string) => void;
};

export const InputField = ({
  placeHolder,
  value,
  onChangeText,
}: TInputField) => (
  <TextInput
    style={styles.input}
    onChangeText={onChangeText}
    value={value}
    placeholder={placeHolder}
    placeholderTextColor={colors.white1}
  />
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
});
