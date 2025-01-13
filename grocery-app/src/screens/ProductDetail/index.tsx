import { useCallback, useEffect } from 'react';
import { Image, ScrollView, TouchableOpacity, View } from 'react-native';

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
import { SCREENS } from '@/constants';

// Context
import { useCartCtx, useProductCtx } from '@/context';

// Interface
import { NestedScreenNavigationProps } from '@/interfaces';

// Themes
import { AppTheme } from '@/themes';

// Style
import { styles } from './style';

type ProductDetailSCreenProps = NestedScreenNavigationProps<
  typeof SCREENS.PRODUCT_DETAIL
>;

export const ProductDetailScreen = ({
  route,
  navigation,
}: ProductDetailSCreenProps) => {
  const { fetchProductId, product } = useProductCtx();
  const { fetchCart, patchCarts, carts } = useCartCtx();

  const { _id: cartId, cartItems } = carts || {};
  const { _id: productId } = product || {};

  const { id: ProductId } = route.params;
  const handleNavigateBack = () => {
    navigation.goBack();
  };

  const handleAddToCart = useCallback(async () => {
    const newCartItems = [...cartItems];

    const itemExist = newCartItems.find(cartItem => {
      const { product: productItem } = cartItem || {};
      const { _id } = productItem || {};

      return _id === productId;
    });

    if (itemExist) {
      itemExist.quantity = itemExist.quantity + 1;
    } else {
      newCartItems.push({ product, quantity: 1 });
    }
    patchCarts(cartId, newCartItems);
    navigation.navigate(SCREENS.CART);
  }, [cartId, cartItems, navigation, patchCarts, product, productId]);

  useEffect(() => {
    fetchProductId(ProductId);
    fetchCart();
  }, []);

  const {
    title,
    description,
    price,
    image,
    category,
    condition,
    priceType,
    location,
  } = product || {};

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
                </Text>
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
        <Button variant="secondary" onPress={handleAddToCart}>
          Add to cart
        </Button>
      </View>
    </View>
  );
};
