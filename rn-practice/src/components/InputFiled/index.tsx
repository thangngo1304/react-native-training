import { FONTS } from '@/constants';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

export const InputField = () => {
  const [text, onChangeText] = useState('Useless Text');

  return (
    <TextInput style={styles.input} onChangeText={onChangeText} value={text} />
  );
};

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: '#FFF',
    width: '80%',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFF',
    borderRadius: 24,
    fontFamily: FONTS.montserratRegular,
    fontSize: 18,
  },
});
