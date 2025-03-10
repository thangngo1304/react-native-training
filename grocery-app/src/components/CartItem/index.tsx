import { AppTheme } from '@/themes';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { useCallback } from 'react';
import { styles } from './styles';

export type CartItemProps = {
  id?: string;
  title?: string;
  image?: string;
  price?: number;
  quantity: number;
  onRemove: (id: string) => void;
};

export const CartItem = ({
  id,
  title,
  price,
  image,
  quantity,
  onRemove,
}: CartItemProps) => {
  const handleRemoveItem = useCallback(() => {
    onRemove && onRemove(id as string);
  }, [id, onRemove]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.infoCart}>
        <Image
          source={{ uri: image }}
          style={[styles.image]}
          resizeMode="cover"
        />
        <View style={styles.groupInfo}>
          <Text
            variant="title"
            color={AppTheme.textQuinary}
            style={{ maxWidth: 260 }}>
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
              </Text>{' '}
              50% off
            </Text>
          </View>
          <Text variant="title" color={AppTheme.textQuinary}>
            Quantity: {quantity}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.buttonRemove} onPress={handleRemoveItem}>
        <Text variant="title" color={AppTheme.textQuinary}>
          Remove
        </Text>
      </TouchableOpacity>
    </View>
  );
};
