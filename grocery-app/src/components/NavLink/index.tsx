import { memo } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Text from '../Text';

interface NavLinkProps {
  text: string;
  link: string;
  onPress: () => void;
}

export const NavLink = memo(({ onPress, text, link }: NavLinkProps) => (
  <View style={styles.text}>
    <Text size="md">{text}</Text>
    <TouchableOpacity onPress={onPress}>
      <Text variant="heading" size="md">
        {link}
      </Text>
    </TouchableOpacity>
  </View>
));

const styles = StyleSheet.create({
  text: {
    display: 'flex',
    flexDirection: 'row',
    gap: 5,
  },
});
