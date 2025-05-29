import { Redirect, Stack } from "expo-router";
import React from "react";
import { useAuth } from '@clerk/clerk-expo'
import { ROUTES } from "@/constants";

export default function AuthLayout() {
  const { isSignedIn } = useAuth()

  if (isSignedIn) {
    return <Redirect href={ROUTES.WELCOME} />
  }
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
    </Stack>
  );
}
