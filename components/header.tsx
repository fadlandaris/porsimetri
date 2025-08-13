import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { homeStyles } from '@/assets/styles/home.styles'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useUser } from '@clerk/clerk-expo'
import * as Location from 'expo-location'

const HeaderSection = () => {
  const router = useRouter()
  const { user } = useUser()
  const [locationName, setLocationName] = useState<string>('Memuat lokasi...')

  useEffect(() => {
    (async () => {
      try {
        // 1. Minta izin
        let { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== 'granted') {
          setLocationName('Lokasi tidak diizinkan')
          return
        }

        // 2. Ambil posisi sekarang
        let loc = await Location.getCurrentPositionAsync({})
        
        // 3. Reverse geocoding
        let [address] = await Location.reverseGeocodeAsync({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude
        })

        if (address) {
          // Kamu bisa atur sesuai kebutuhan, misal:
          setLocationName(`${address.subregion || address.city || 'Lokasi tidak diketahui'}`)
        }
      } catch (err) {
        console.error(err)
        setLocationName('Gagal memuat lokasi')
      }
    })()
  }, [])

  return (
    <View style={homeStyles.headerContainer}>
      <View>
        <View style={homeStyles.locationContainer}>
          <Text style={{ fontSize: 12 }}>📍</Text>
          <Text style={homeStyles.locationText}>{locationName}</Text>
        </View>
        <Text style={homeStyles.welcomeText}> Welcome {user?.username || 'User'}!</Text>
      </View>
      <TouchableOpacity onPress={() => router.push('/(tabs)/favorite')} style={homeStyles.favoriteContainer}>
        <Ionicons style={homeStyles.favoriteIcon} name='heart'/>
      </TouchableOpacity>
    </View>
  )
}

export default HeaderSection
