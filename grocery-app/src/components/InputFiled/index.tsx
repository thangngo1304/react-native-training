import { AppTheme, colors, FONTS } from '@/themes';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

type TInputField = {
  placeHolder: string;
};

export const InputField = ({ placeHolder }: TInputField) => {
  const [text, onChangeText] = useState('');

  return (
    <TextInput
      style={styles.input}
      onChangeText={onChangeText}
      value={text}
      placeholder={placeHolder}
      placeholderTextColor={colors.white}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: colors.white,
    width: '80%',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: AppTheme.textPrimary,
    borderRadius: 24,
    fontFamily: FONTS.regular,
    fontSize: 18,
  },
});
