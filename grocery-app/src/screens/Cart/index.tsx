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
import { useGetCart, usePatchCart } from '@/apis';

type ProductCartScreenProps = NestedScreenNavigationProps<typeof SCREENS.CART>;

export const CartScreen = ({ navigation }: ProductCartScreenProps) => {
  const { getCart } = useGetCart();
  const { mutate } = usePatchCart();

  const { id: cartId, cartItems } = getCart || {};

  const totalPrice = useMemo(() => calculateTotalPrice(cartItems), [cartItems]);
  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  const handleRemoveItem = useCallback(
    async (productId: string) => {
      const newCartItems = cartItems?.filter(Item => {
        const { product } = Item || {};
        const { id } = product || {};

        return id !== productId;
      });

      mutate({ cardId: cartId!, cartItems: newCartItems! });
    },
    [cartId, cartItems, mutate],
  );

  const handleCheckout = useCallback(async () => {
    mutate({ cardId: cartId!, cartItems: [] });

    navigation.navigate(SCREENS.HOME_TAB);
  }, [mutate, cartId, navigation]);

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  return (
    <View style={style.container}>
      <HeaderNested title="My Cart" onNavigateBack={handleNavigateBack} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {cartItems?.map(cartList => {
          const { product, quantity } = cartList || {};
          const { id, title, price, image } = product || {};
          return (
            <View key={title}>
              <CartItem
                id={id}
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
