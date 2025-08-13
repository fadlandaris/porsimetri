import { Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator, View } from 'react-native'
import React, { useCallback, useState } from 'react'
import { useUser } from '@clerk/clerk-expo'
import { router, useFocusEffect } from 'expo-router'
import { getRecentFoodIds } from '@/utils/get-recent-search'
import { db } from '@/lib/firebaseConfig'
import { doc, getDoc } from 'firebase/firestore'
import FoodCardSection from '@/components/food-card'
import { deleteAllRecentByUser } from '@/utils/delete-recent-by-user'
import { recentStyles } from '@/assets/styles/recent.styles'
import { Ionicons } from '@expo/vector-icons'
import { homeStyles } from '@/assets/styles/home.styles'
import { favoriteStyles } from '@/assets/styles/favorite.styles'
import { COLORS } from '@/constants/colors'
import HeroSection from '@/components/hero'

const RecentSearchScreen = () => {
  const { user } = useUser()
  const userId = user?.id

  const [allFoodRecentData, setAllFoodRecentData] = useState<any[]>([])
  const [isDeleting, setIsDeleting] = useState(false)

  useFocusEffect(
    useCallback(() => {
      const fetchRecent = async () => {
        if (!userId) return
        const recentIds = await getRecentFoodIds(userId)
  
        const recentFoods = []
        for (const foodId of recentIds) {
          const docRef = doc(db, 'foods', foodId)
          const docSnap = await getDoc(docRef)
          if (docSnap.exists()) {
            recentFoods.push({ _id: foodId, ...docSnap.data() })
          }
        }
  
        setAllFoodRecentData(recentFoods)
      }
  
      fetchRecent()
    }, [userId])
  )

  const handleClearAll = () => {
    if (!userId) return

    Alert.alert(
      'Konfirmasi',
      'Apakah kamu yakin ingin menghapus semua recent search?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsDeleting(true)
              await deleteAllRecentByUser(userId)
              setAllFoodRecentData([]) 
            } catch (error) {
              console.error(error)
            } finally {
              setIsDeleting(false)
            }
          }
        }
      ]
    )
  }

  return (
    <View style={recentStyles.recentMainContainer}>
      <ScrollView contentContainerStyle={recentStyles.scrollView} showsVerticalScrollIndicator={false}>

      {/* header container  */}
        <View style={favoriteStyles.headerContainer}>
          <TouchableOpacity onPress={() => router.back()} style={homeStyles.favoriteContainer}>
            <Ionicons style={favoriteStyles.favoriteIconScreen} name='arrow-back-outline' />
          </TouchableOpacity>
          <Text style={favoriteStyles.favoriteTitle}>Recent Search</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/favorite')} style={homeStyles.favoriteContainer}>
            <Ionicons style={[homeStyles.favoriteIcon, {color: COLORS.textLight}]} name='time' />
            <View style={homeStyles.favoriteCount}>
              <Text style={homeStyles.favoriteCountText}>{allFoodRecentData.length}</Text>
            </View>
          </TouchableOpacity>
        </View>

        <HeroSection variant={true}/>

        <TouchableOpacity disabled={isDeleting} onPress={handleClearAll} style={recentStyles.deleteRecentContainer}>
           {isDeleting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={recentStyles.deleteRecentText}>
              Hapus Semua
            </Text>
          )}
        </TouchableOpacity>

        <FoodCardSection
          data={allFoodRecentData}
          variant={'recent'}
          selectedCategory={''}
          searchText={''}
          isSearching={false}
        />
      </ScrollView>
    </View>
  )
}

export default RecentSearchScreen
