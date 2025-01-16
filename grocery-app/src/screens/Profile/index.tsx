import { Header, Text } from '@/components';
import { AppTheme } from '@/themes';
import { TouchableOpacity, View } from 'react-native';
import { useCallback } from 'react';
import { styles } from './styles';
import { signout } from '@/apis';

export const ProfileScreen = () => {
  const handleSignout = useCallback(() => {
    signout();
  }, []);

  return (
    <View>
      <Header title="Profile" />
      <View style={styles.wrapper}>
        <View style={styles.subHeader}>
          <View style={styles.avatar}>
            <Text variant="heading" size="xl">
              T
            </Text>
          </View>
          <View style={styles.infoUser}>
            <Text variant="heading">Tradly Team</Text>
            <Text variant="title" size="xs">
              +1 9998887776
            </Text>
            <Text variant="title" size="xs">
              info@tradly.co
            </Text>
          </View>
        </View>
        <View style={styles.card}>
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
