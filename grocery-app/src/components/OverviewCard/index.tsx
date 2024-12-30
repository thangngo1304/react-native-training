import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

// Components
import Text from '../Text';
import { Button } from '../Button';
import { AppTheme } from '@/themes';

export const OverviewCard = memo(() => (
  <View style={style.wrapper}>
    <View style={style.content}>
      <Text variant="heading" size="base" style={style.text}>
        Ready to deliver to your home
      </Text>
      <Button variant="quaternary" sizes="xs">
        Start Shopping
      </Button>
    </View>
  </View>
));

const style = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  content: {
    backgroundColor: AppTheme.backgroundSecondary,
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingTop: 51,
    paddingBottom: 38,
    gap: 18,
  },
  text: {
    textTransform: 'uppercase',
    maxWidth: 200,
  },
});
