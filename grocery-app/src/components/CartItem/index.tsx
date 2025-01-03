import { AppTheme } from '@/themes';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Text from '../Text';

type CartItem = {
  title?: string;
  image?: string;
  price?: number;
  quantity: number;
  onRemove: () => void;
};

export const CartItem = ({
  title,
  price,
  image,
  quantity,
  onRemove,
}: CartItem) => (
  <View style={styles.wrapper}>
    <View style={styles.infoCart}>
      <Image
        source={{ uri: image }}
        style={[styles.image]}
        resizeMode="cover"
      />
      <View>
        <Text variant="title" color={AppTheme.textQuinary}>
          {title}
        </Text>
        <View style={styles.price}>
          <Text variant="heading" size="md" color={AppTheme.textSecondary}>
            ${price}
          </Text>
          <Text variant="title" color={AppTheme.textQuinary}>
            <Text
              color={AppTheme.textQuinary}
              style={{ textDecorationLine: 'line-through' }}>
              $50
            </Text>
            50% off
          </Text>
        </View>
        <Text>Quantity: {quantity}</Text>
      </View>
    </View>
    <TouchableOpacity style={styles.buttonRemove} onPress={onRemove}>
      <Text variant="title" color={AppTheme.textQuinary}>
        Remove
      </Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: AppTheme.backgroundPrimary,
    marginBottom: 60,
  },
  infoCart: {
    flexDirection: 'row',
    gap: 15,
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 12,
  },
  image: {
    borderRadius: 10,
    width: 102,
    height: 102,
  },
  price: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  buttonRemove: {
    borderTopWidth: 1,
    borderColor: AppTheme.textTertiary,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
});
