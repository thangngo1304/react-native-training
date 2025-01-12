import { StyleSheet, View } from 'react-native';
import Text from '../Text';
import { AppTheme } from '@/themes';
import { formatAmountNumber } from '@/utils';
import { style } from './style';

type TTotalCart = {
  totalPrice: number;
  totalQuantity: number;
};

export const TotalCart = ({ totalPrice, totalQuantity }: TTotalCart) => (
  <View style={style.wrapper}>
    <View style={style.groupInfo}>
      <Text variant="heading" size="md" color={AppTheme.textSenary}>
        Price Details
      </Text>
      <View style={style.infoItem}>
        <Text color={AppTheme.textSenary}>Price ({totalQuantity} item)</Text>
        <Text color={AppTheme.textSenary}>
          ${formatAmountNumber(totalPrice.toString())}
        </Text>
      </View>
      <View style={style.infoItem}>
        <Text color={AppTheme.textSenary}>Delivery fee</Text>
        <Text color={AppTheme.textSenary}>Info</Text>
      </View>
    </View>
    <View style={style.totalAmount}>
      <Text variant="heading" size="md" color={AppTheme.textSenary}>
        Total Amount
      </Text>
      <Text variant="heading" size="md" color={AppTheme.textSenary}>
        ${formatAmountNumber(totalPrice.toString())}
      </Text>
    </View>
  </View>
);
