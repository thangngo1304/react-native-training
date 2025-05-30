export const BASE_API = "";
export const STATISTICAL_API = process.env.EXPO_PUBLIC_API_URL || BASE_API;
export const SECRET_KEY = "MySecretKey123!";

export const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

export const API_PATH = {
  LOGIN: "login",
  SIGNUP: "signup",
  USER: "users",
  PLAYLIST: "playlist",
};

export const IMAGE_SERVICE_KEY = process.env.EXPO_PUBLIC_IMAGES_SERVICE_API_KEY;
