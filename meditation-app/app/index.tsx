import React from "react";
import { Redirect } from "expo-router";
import { authStore } from "@/store";

const Screen = () => {
  const isToken = authStore((state) => state.accessToken);
  return isToken ? <Redirect href="/(tabs)" /> : <Redirect href="/(auths)" />;
};
export default Screen;
