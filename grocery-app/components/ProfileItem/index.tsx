import React from 'react';
import { View } from 'react-native';
import Text from '../Text';
import { AppTheme } from '@/themes';
import { styles } from './styles';

interface ProfileItemProps {
  text: string;
}

const ProfileItem = ({ text }: ProfileItemProps) => (
  <View style={styles.wrapper}>
    <Text variant="title" color={AppTheme.textQuinary}>
      {text}
    </Text>
  </View>
);

export default ProfileItem;
