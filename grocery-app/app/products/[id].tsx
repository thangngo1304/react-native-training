import React from 'react';
import Toast from 'react-native-toast-message';
import {
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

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
import { NOTIFICATION_ACTION_KEYS, ROUTES, SUCCESS_MESSAGES } from '@/constants';

// Themes
import { AppTheme } from '@/themes';

// Style
import { userStore } from '@/store';
import { router, useLocalSearchParams } from 'expo-router';
import { checkAndRequestNotificationPermission, scheduleNotification } from '@/utils';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const { getCart } = useGetCart();
  const { mutate: updateCart, isPending } = usePatchCart();
  const userId = userStore((state) => state.id);

  const { productDetails } = useGetProductDetails(id);

  const handleNavigateBack = () => {
    router.back();
  };

  const handleAddToCart = async () => {
    const currentCartItems = getCart?.cartItems || [];
    const newCartItems = [...(currentCartItems || [])];

    const itemExist = newCartItems.find((cartItem) => {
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
        onSuccess: async () => {
          await checkAndRequestNotificationPermission()
          Toast.show({
            type: 'success',
            text1: 'Add product success',
            text2: SUCCESS_MESSAGES.ADD_PRODUCT,
          });
          scheduleNotification(
            'Add product success',
            SUCCESS_MESSAGES.ADD_PRODUCT,
            NOTIFICATION_ACTION_KEYS.HANDLE_DEEPLINKING,
          )


          // showNotification({
          //   title: 'Add product success',
          //   body: SUCCESS_MESSAGES.ADD_PRODUCT,
          // });
        },
        onError: (err) => {
          Toast.show({
            type: 'error',
            text1: 'Add product failed',
            text2: err,
          });
        },
      },
    );

    // navigation.navigate(SCREENS.CART);
    router.push(ROUTES.CART);
  };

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
                  style={{ textDecorationLine: 'line-through' }}
                >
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
              style={styles.description}
            >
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
          isLoading={isPending}
        >
          Add to cart
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    height: '100%',
    backgroundColor: AppTheme.backgroundTertiary,
  },
  navigation: {
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    top: 50,
    zIndex: 100,
  },
  groupNav: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  productImage: {
    width: 'auto',
    height: 226,
  },
  buttonNav: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    backgroundColor: 'rgba(255,255,255, .4)',
    borderRadius: 150,
  },
  productInfo: {
    flexDirection: 'column',
    paddingBottom: 100,
  },
  subHeading: {
    padding: 16,
    paddingBottom: 25,
    marginBottom: 6,
    backgroundColor: AppTheme.backgroundPrimary,
    flexDirection: 'column',
    gap: 10,
  },
  price: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  store: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 20,
    marginBottom: 6,
    backgroundColor: AppTheme.backgroundPrimary,
  },
  description: {
    backgroundColor: AppTheme.backgroundPrimary,
    padding: 30,
    borderRadius: 8,
    marginBottom: 6,
  },
  detail: {
    flexDirection: 'column',
    gap: 20,
    backgroundColor: AppTheme.backgroundPrimary,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 30,
    marginBottom: 6,
  },
  buttonAddToCart: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: AppTheme.backgroundPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 32,
  },
});
