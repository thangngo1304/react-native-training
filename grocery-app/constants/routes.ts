export const ROUTES = {
  LOGIN: '/(auths)/login',
  HOME: '/(tabs)',
  BROWSE: '/(tabs)/browse',
  ORDER_HISTORY: '/(tabs)/order-history',
  PROFILE: '/(tabs)/profile',
  CART: '/cart',
  CATEGORY: (id: number) => `/categories/${id}` as const,
  PRODUCT_DETAILS: (id: string) => `/products/${id}` as const,
} as const;
