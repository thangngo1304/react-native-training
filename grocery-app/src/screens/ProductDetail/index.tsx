import { useCallback } from 'react';
import Toast from 'react-native-toast-message';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';

// API
import { useGetCart, useGetProductDetails, usePatchCart } from '@/apis';

// Components
import {
  ArrowIcon,
  Avatar,
  Button,
  HeartIcon,
  MoreIcon,
  ShareIcon,
  Text,
} from '@/components';

// Constants
import { SCREENS, SUCCESS_MESSAGES } from '@/constants';

// Interface
import { RootScreenNavigationProps } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';

// Style
import { styles } from './styles';
import { userStore } from '@/store';
import { showNotification } from '@/utils';

type ProductDetailSCreenProps = RootScreenNavigationProps<
  typeof SCREENS.PRODUCT_DETAIL
>;

export const ProductDetailScreen = ({
  route,
  navigation,
}: ProductDetailSCreenProps) => {
  const { id } = route.params;
  const { getCart } = useGetCart();
  const { mutate: updateCart, isPending } = usePatchCart();
  const userId = userStore(state => state.id);

  const { productDetails } = useGetProductDetails(id);

  const handleNavigateBack = () => {
    navigation.goBack();
  };

  const handleAddToCart = useCallback(async () => {
    const currentCartItems = getCart?.cartItems || [];
    const newCartItems = [...(currentCartItems || [])];

    const itemExist = newCartItems.find(cartItem => {
      const { product: productItem } = cartItem || {};
      const { id: _id } = productItem || {};

      return _id === id;
    });

    if (itemExist) {
      itemExist.quantity = itemExist.quantity + 1;
    } else {
      newCartItems.push({ product: productDetails, quantity: 1 });
    }

    updateCart(
      { userId: userId!, cartItems: newCartItems! },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Add product success',
            text2: SUCCESS_MESSAGES.ADD_PRODUCT,
          });

          showNotification({
            title: 'Add product success',
            body: SUCCESS_MESSAGES.ADD_PRODUCT,
          });
        },
        onError: err => {
          Toast.show({
            type: 'error',
            text1: 'Add product failed',
            text2: err,
          });
        },
      },
    );

    navigation.navigate(SCREENS.CART);
  }, [getCart, userId, updateCart, navigation, id, productDetails]);

  const {
    title,
    description,
    price,
    image,
    category,
    condition,
    priceType,
    location,
  } = productDetails || {};

  return (
    <View style={styles.wrapper}>
      <View style={styles.navigation}>
        <TouchableOpacity style={styles.buttonNav} onPress={handleNavigateBack}>
          <ArrowIcon />
        </TouchableOpacity>
        <View style={styles.groupNav}>
          <TouchableOpacity style={styles.buttonNav}>
            <ShareIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonNav}>
            <HeartIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonNav}>
            <MoreIcon />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.productInfo}>
          <Image
            source={{ uri: image }}
            style={[styles.productImage]}
            resizeMode="cover"
          />
          <View style={styles.subHeading}>
            <Text variant="heading" size="md" color={AppTheme.textQuinary}>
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
          </View>
          <View style={styles.store}>
            <Avatar title="Tradly Store" color={AppTheme.textQuinary} />
            <Button variant="secondary" sizes="xs">
              Follow
            </Button>
          </View>
          <View>
            <Text
              color={AppTheme.textQuinary}
              size="sm"
              style={styles.description}>
              {description}
            </Text>
          </View>
          <View style={styles.detail}>
            <Text variant="heading" size="md" color={AppTheme.textSenary}>
              Details
            </Text>
            <View style={{ gap: 10 }}>
              <Text color={AppTheme.textQuinary}>Condition: {condition}</Text>
              <Text color={AppTheme.textQuinary}>Price Type: {priceType}</Text>
              <Text color={AppTheme.textQuinary}>Category: {category}</Text>
              <Text color={AppTheme.textQuinary}>Location: {location}</Text>
            </View>
          </View>
          <View style={styles.detail}>
            <Text variant="heading" size="md" color={AppTheme.textSenary}>
              Additional Details
            </Text>
            <View>
              <Text color={AppTheme.textQuinary}>
                Delivery Details: Home Delivery Available, Cash On Delivery
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
      <View style={styles.buttonAddToCart}>
        <Button
          variant="secondary"
          onPress={handleAddToCart}
          isLoading={isPending}>
          Add to cart
        </Button>
      </View>
    </View>
  );
};
