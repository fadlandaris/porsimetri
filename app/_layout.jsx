// app/_layout.jsx
import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { Slot } from 'expo-router'
import { useFonts, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold } from '@expo-google-fonts/manrope'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { StatusBar } from 'expo-status-bar'
import SafeAreaScreen from '@/components/safe-screen'
import { FavoriteProvider } from '@/context/favorite-context'
import { makeRedirectUri } from 'expo-auth-session'

SplashScreen.preventAutoHideAsync()

const PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY

// Export ini kalau kamu butuh saat memanggil OAuth login via Clerk
export const redirectUrl = makeRedirectUri({
  scheme: 'porsimetri',
  path: 'oauth-native-callback'
})

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  })

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded])

  if (!fontsLoaded) {
    return null
  }

  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} tokenCache={tokenCache}>
      <FavoriteProvider>
        <SafeAreaScreen>
          <StatusBar style="dark" />
          <Slot />
        </SafeAreaScreen>
      </FavoriteProvider>
    </ClerkProvider>
  )
}
