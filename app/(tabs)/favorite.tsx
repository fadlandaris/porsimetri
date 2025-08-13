import { favoriteStyles } from '@/assets/styles/favorite.styles'
import { homeStyles } from '@/assets/styles/home.styles'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import React, { useState, useCallback } from 'react'
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import FoodCardSection from '@/components/food-card'
import { useUser } from '@clerk/clerk-expo'
import { getFavoriteFoodIds } from '@/utils/get-favorite-food'
import { db } from '@/lib/firebaseConfig'
import { doc, getDoc } from 'firebase/firestore'
import { useFocusEffect } from '@react-navigation/native'
import { COLORS } from '@/constants/colors'

const FavoriteScreen = () => {
  const { user } = useUser()
  const userId = user?.id

  const [allFoodFavoData, setAllFoodFavoData] = useState<any[]>([])
  const [searchText, setSearchText] = useState('')
  const [searchFavoData, setSearchFavoData] = useState<any[]>([])

useFocusEffect(
  useCallback(() => {
    const fetchFavorites = async () => {
      if (!userId) return
      const favIds = await getFavoriteFoodIds(userId)

      const foods = []
      for (const foodId of favIds) {
        const docRef = doc(db, 'foods', foodId)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          foods.push({ _id: foodId, ...docSnap.data() })
        }
      }

      setAllFoodFavoData(foods)
      setSearchFavoData(foods)
    }

    fetchFavorites()
  }, [userId])
)

  const searchFunction = (text: string) => {
    if (text.trim() === '') {
      setAllFoodFavoData(searchFavoData)
    } else {
      const searchFiltered = searchFavoData.filter(item =>
        item.title && item.title.toLowerCase().includes(text.toLowerCase())
      )
      setAllFoodFavoData(searchFiltered)
    }
  }

  const handleSearch = (text: string) => {
    setSearchText(text)
    searchFunction(text)
  }

  const handleRemoveFromFavorite = (foodId: string) => {
    setAllFoodFavoData(prev => prev.filter(item => item._id !== foodId))
    setSearchFavoData(prev => prev.filter(item => item._id !== foodId))
  }

  return (
    <View style={favoriteStyles.favoriteContainer}>
      <ScrollView style={favoriteStyles.scrollView}>

        {/* header container  */}
        <View style={favoriteStyles.headerContainer}>
          <TouchableOpacity onPress={() => router.back()} style={homeStyles.favoriteContainer}>
            <Ionicons style={favoriteStyles.favoriteIconScreen} name='arrow-back-outline' />
          </TouchableOpacity>
          <Text style={favoriteStyles.favoriteTitle}>Favorite</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/favorite')} style={homeStyles.favoriteContainer}>
            <Ionicons style={homeStyles.favoriteIcon} name='heart' />
            <View style={homeStyles.favoriteCount}>
              <Text style={homeStyles.favoriteCountText}>{allFoodFavoData.length}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Search Input */}
        <View style={favoriteStyles.inputContainer}>
          <TextInput
            style={homeStyles.searchInput}
            placeholder='Search Favorite'
            placeholderTextColor={COLORS.textLight}
            value={searchText}
            onChangeText={handleSearch}
          />
          <Ionicons style={homeStyles.searchIcon} name='search-outline' />
          <TouchableOpacity style={homeStyles.filterContainer}>
            <Text style={homeStyles.filterText}>Filter</Text>
            <View style={homeStyles.iconContainer}>
              <Ionicons style={homeStyles.inputIcon} name='filter' />
            </View>
          </TouchableOpacity>
        </View>

        {/* Favorite Food Cards */}
        <View>
          <FoodCardSection
            data={allFoodFavoData}
            variant={'favorite'}
            searchText={searchText}
            selectedCategory={''}
            isSearching={searchText.trim().length > 0}
            onFavoriteToggle={handleRemoveFromFavorite}
          />
        </View>
      </ScrollView>
    </View>
  )
}

export default FavoriteScreen
