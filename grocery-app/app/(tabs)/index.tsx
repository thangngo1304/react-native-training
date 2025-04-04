import React, { useEffect, useMemo } from "react";
import { StyleSheet, View } from "react-native";

// Apis
import { useGetCart, useGetProducts } from "@/apis";

// Components
import {
  Header,
  OverviewCard,
  ProductCategory,
  ProductOverview,
} from "@/components";

// Constants
import { ROUTES, SCREENS } from "@/constants";

// Interface

// Utils
import { calculateTotalQuantity } from "@/utils";

// Style
import { AppTheme } from "@/themes";
import { router } from "expo-router";

const PerformanceMeasureView = __DEV__
  ? require("@shopify/react-native-performance").PerformanceMeasureView
  : View;

const useStartProfiler = __DEV__
  ? require("@shopify/react-native-performance").useStartProfiler
  : () => () => { };

export default function HomeScreen() {
  const { productData, isLoading } = useGetProducts();
  const { getCart } = useGetCart();
  const { cartItems } = getCart || {};

  const startProfiler = useStartProfiler();

  useEffect(() => {
    startProfiler({ source: SCREENS.HOME_TAB });
  }, [startProfiler]);

  const totalQuantity = useMemo(
    () => calculateTotalQuantity(cartItems),
    [cartItems],
  );

  // const handleNavigateProductDetail = (id: string) => {
  //   navigation.navigate(SCREENS.PRODUCT_DETAIL, { id });
  // };

  // const handleNavigateCartScreen = () => {
  //   navigation.navigate(SCREENS.CART);
  // };

  const handleNavigateCategoryScreen = (id: number) => {
    router.push(ROUTES.CATEGORY(id))
  };

  // const handlePressSeeAll = () => {
  //   navigation.navigate(SCREENS.BROWSE_TAB);
  // };

  return (
    <PerformanceMeasureView
      interactive={!isLoading}
      screenName={SCREENS.HOME_TAB}
    >
      <View style={styles.container}>
        <Header
          title="Groceries"
          totalQuantity={totalQuantity}
          onNavigate={() => { }}
          isSearch
        />
        <OverviewCard />
        <ProductCategory onCategory={handleNavigateCategoryScreen} />
        <ProductOverview
          title="New product"
          productData={productData}
          onPress={() => { }}
          onNavigation={() => { }}
        />
      </View>
    </PerformanceMeasureView>
  );
}

export const styles = StyleSheet.create({
  container: {
    paddingBottom: 172,
    backgroundColor: AppTheme.backgroundTertiary,
  },
});
