import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { Slot } from 'expo-router'
import { useFonts, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold } from '@expo-google-fonts/manrope'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import { StatusBar } from 'expo-status-bar'
import SafeAreaScreen from '@/components/safe-screen'
import { FavoriteProvider } from '@/context/favorite-context' 

SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync()
    }
  }, [fontsLoaded])

  if (!fontsLoaded) {
    return null
  }

  return (
    <ClerkProvider tokenCache={tokenCache}>
      <FavoriteProvider>
        {/* <RecentSearchProvider>  */}
          <SafeAreaScreen>
            <StatusBar style="dark" />
            <Slot />
          </SafeAreaScreen>
        {/* </RecentSearchProvider> */}
      </FavoriteProvider>
    </ClerkProvider>
  )
}
