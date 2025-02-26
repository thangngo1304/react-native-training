import { useCallback, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import Toast from 'react-native-toast-message';

// Apis
import { useGetCart, usePatchCart } from '@/apis';

// Components
import { Button, CartItem, HeaderNested, TotalCart } from '@/components';

// Store
import { userStore } from '@/store';

// Constants
import { SCREENS, SUCCESS_MESSAGES } from '@/constants';

// Interface
import { RootScreenNavigationProps } from '@/interfaces';

// Style
import { styles } from './styles';

// Utils
import {
  calculateTotalPrice,
  calculateTotalQuantity,
  showNotification,
} from '@/utils';

type ProductCartScreenProps = RootScreenNavigationProps<typeof SCREENS.CART>;

export const CartScreen = ({ navigation }: ProductCartScreenProps) => {
  const { getCart } = useGetCart();
  const { mutate, isPending } = usePatchCart();
  const userId = userStore(state => state.id);

  const { cartItems } = getCart || {};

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

      mutate(
        { userId: userId!, cartItems: newCartItems! },
        {
          onSuccess: () => {
            Toast.show({
              type: 'success',
              text1: 'Remove Success',
              text2: SUCCESS_MESSAGES.DELETE_CART_ITEM,
            });
          },
        },
      );
    },
    [userId, cartItems, mutate],
  );

  const handleCheckout = useCallback(async () => {
    mutate({ userId: userId!, cartItems: [] });
    Toast.show({
      type: 'success',
      text1: 'Checkout success',
    });

    showNotification({
      title: 'Checkout success',
      body: 'You have successfully checked out the order',
    });

    navigation.navigate(SCREENS.HOME_TAB);
  }, [mutate, userId, navigation]);

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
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
      <View style={styles.buttonCheckout}>
        <Button
          variant="secondary"
          onPress={handleCheckout}
          isLoading={isPending}>
          Checkout
        </Button>
      </View>
    </View>
  );
};
