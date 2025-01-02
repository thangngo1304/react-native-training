import { HeaderNested } from '@/components';
import { SCREENS } from '@/constants';
import { NestedScreenNavigationProps } from '@/interfaces';
import { View } from 'react-native';

type ProductCartScreenProps = NestedScreenNavigationProps<typeof SCREENS.CART>;

export const CartScreen = ({ navigation }: ProductCartScreenProps) => {
  const handleNavigateBack = () => {
    navigation.goBack();
  };
  return (
    <View>
      <HeaderNested title="My Cart" onNavigateBack={handleNavigateBack} />
    </View>
  );
};
