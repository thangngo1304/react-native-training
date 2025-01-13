import { Header, Text } from '@/components';
import { AppTheme } from '@/themes';
import { TouchableOpacity, View } from 'react-native';
import { style } from './style';
import { useAuthCtx } from '@/context';
import { useCallback } from 'react';

export const ProfileScreen = () => {
  const { signout } = useAuthCtx();

  const handleSignout = useCallback(() => {
    signout();
  }, []);

  return (
    <View>
      <Header title="Profile" />
      <View style={style.wrapper}>
        <View style={style.subHeader}>
          <View style={style.avatar}>
            <Text variant="heading" size="xl">
              T
            </Text>
          </View>
          <View style={style.infoUser}>
            <Text variant="heading">Tradly Team</Text>
            <Text variant="title" size="xs">
              +1 9998887776
            </Text>
            <Text variant="title" size="xs">
              info@tradly.co
            </Text>
          </View>
        </View>
        <View style={style.card}>
          <TouchableOpacity onPress={handleSignout}>
            <Text variant="title" color={AppTheme.textQuaternary}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
