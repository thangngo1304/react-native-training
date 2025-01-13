import { useCallback, useEffect, useMemo } from 'react';
import { ScrollView, View } from 'react-native';

// Components
import { Button, CartItem, HeaderNested, TotalCart } from '@/components';

// Constants
import { SCREENS } from '@/constants';

// Context
import { useCartCtx } from '@/context';

// Interface
import { NestedScreenNavigationProps } from '@/interfaces';

// Style
import { style } from './style';
import { calculateTotalPrice, calculateTotalQuantity } from '@/utils';

type ProductCartScreenProps = NestedScreenNavigationProps<typeof SCREENS.CART>;

export const CartScreen = ({ navigation }: ProductCartScreenProps) => {
  const { fetchCart, patchCarts, carts } = useCartCtx();

  const { _id: cartId, cartItems } = carts || {};

  const totalPrice = useMemo(() => calculateTotalPrice(cartItems), [cartItems]);
  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleRemoveItem = useCallback(
    async (productId: string) => {
      const newCartItems = cartItems.filter(Item => {
        const { product } = Item || {};
        const { _id: id } = product || {};

        return id !== productId;
      });
      patchCarts(cartId, newCartItems);
    },
    [cartId, cartItems, patchCarts],
  );

  const handleCheckout = useCallback(async () => {
    patchCarts(cartId, []);

    navigation.navigate(SCREENS.HOME_TAB);
  }, [patchCarts, cartId, navigation]);

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  return (
    <View style={style.container}>
      <HeaderNested title="My Cart" onNavigateBack={handleNavigateBack} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {cartItems?.map(cartList => {
          const { product, quantity } = cartList || {};
          const { _id, title, price, image } = product || {};
          return (
            <View key={title}>
              <CartItem
                id={_id}
                title={title}
                price={price}
                image={image}
                quantity={quantity}
                onRemove={handleRemoveItem}
              />
            </View>
          );
        })}
        <TotalCart totalPrice={totalPrice} totalQuantity={totalQuantity} />
      </ScrollView>
      <View style={style.buttonCheckout}>
        <Button variant="secondary" onPress={handleCheckout}>
          Checkout
        </Button>
      </View>
    </View>
  );
};
