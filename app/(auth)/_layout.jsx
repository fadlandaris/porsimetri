import { Redirect, Stack } from 'expo-router'
import { useUser } from '@clerk/clerk-expo'
import { Text, View } from 'react-native'

export default function AuthRoutesLayout() {
  const { isLoaded, isSignedIn, user } = useUser()

  // Tampilkan loading sementara user info belum siap
  if (!isLoaded) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text>Loading...</Text>
      </View>
    )
  }

  if (isSignedIn) {
    const role = user?.publicMetadata?.role

    if (role === 'admin') {
      return <Redirect href="/admin/add-food" />
    }

    return <Redirect href="/" />
  }

  // Belum login → tetap tampilkan screen auth
  return <Stack screenOptions={{ headerShown: false }} />
}
