import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { AppTheme } from '@/themes';

type TAvatarProps = {
  title: string;
  color: string;
};

export const Avatar = ({ title, color }: TAvatarProps) => (
  <View style={style.wrapper}>
    <View style={style.avatar}>
      <Text variant="heading" size="xl">
        T
      </Text>
    </View>
    <Text variant="title" color={color}>
      {title}
    </Text>
  </View>
);

const style = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 150,
    backgroundColor: AppTheme.backgroundBody,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
