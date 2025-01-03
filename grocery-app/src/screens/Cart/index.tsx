import { CartItem, HeaderNested } from '@/components';
import { SCREENS } from '@/constants';
import { useCartCtx } from '@/context';
import { NestedScreenNavigationProps } from '@/interfaces';
import { useEffect } from 'react';
import { View } from 'react-native';

type ProductCartScreenProps = NestedScreenNavigationProps<typeof SCREENS.CART>;

export const CartScreen = ({ navigation }: ProductCartScreenProps) => {
  const { fetchCart, cart } = useCartCtx();

  const { id: cartId, cartItems } = cart || {};

  useEffect(() => {
    fetchCart();
  }, []);

  const handleNavigateBack = () => {
    navigation.goBack();
  };
  return (
    <View>
      <HeaderNested title="My Cart" onNavigateBack={handleNavigateBack} />
      {cartItems?.map(cartList => {
        const { product, quantity } = cartList || {};
        const { title, price, image } = product || {};
        return (
          <CartItem
            title={title}
            price={price}
            image={image}
            quantity={quantity}
            onRemove={() => {}}
          />
        );
      })}
    </View>
  );
};
