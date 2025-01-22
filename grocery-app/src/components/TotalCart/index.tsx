import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { AppTheme } from '@/themes';
import { formatAmountNumber } from '@/utils';
import { styles } from './styles';

type TTotalCart = {
  totalPrice: number;
  totalQuantity: number;
};

export const TotalCart = ({ totalPrice, totalQuantity }: TTotalCart) => (
  <View style={styles.wrapper}>
    <View style={styles.groupInfo}>
      <Text variant="heading" size="md" color={AppTheme.textSenary}>
        Price Details
      </Text>
      <View style={styles.infoItem}>
        <Text color={AppTheme.textSenary}>
          Price ({totalQuantity} {totalQuantity > 1 ? 'items' : 'item'})
        </Text>
        <Text color={AppTheme.textSenary}>
          ${formatAmountNumber(totalPrice.toString())}
        </Text>
      </View>
      <View style={styles.infoItem}>
        <Text color={AppTheme.textSenary}>Delivery fee</Text>
        <Text color={AppTheme.textSenary}>Info</Text>
      </View>
    </View>
    <View style={styles.totalAmount}>
      <Text variant="heading" size="md" color={AppTheme.textSenary}>
        Total Amount
      </Text>
      <Text variant="heading" size="md" color={AppTheme.textSenary}>
        ${formatAmountNumber(totalPrice.toString())}
      </Text>
    </View>
  </View>
);
