import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { homeStyles } from '@/assets/styles/home.styles'
import { Ionicons } from '@expo/vector-icons'
import { ImageBackground, ImageSource } from 'expo-image'
import { router } from 'expo-router'
import { favoriteStyles } from '@/assets/styles/favorite.styles'
import { useUser } from '@clerk/clerk-expo'
import { getFavoriteFoodIds } from '@/utils/get-favorite-food'
import { toggleFavorite } from '@/utils/togle-favorite'
import { useFavorite } from '@/context/favorite-context'
import { toggleRecent } from '@/utils/toggle-recent-search'
import { getRecentFoodIds } from '@/utils/get-recent-search'


const FoodCardSection = ({
  data,
  variant,
  searchText,
  selectedCategory,
  isSearching,
  loading, // <- tambahan
  onFavoriteToggle,
}: {
  data: any
  variant: string
  searchText: string
  selectedCategory: string
  isSearching: boolean
  loading?: boolean // <- tambahan
  onFavoriteToggle?: (foodId: string) => void
}) => {
  const { user } = useUser()
  const userId = user?.id
  const { favoriteIds, setFavoriteIds } = useFavorite()

  useEffect(() => {
    const loadFavorites = async () => {
      if (userId) {
        const favs = await getFavoriteFoodIds(userId)
        setFavoriteIds(favs)
      }
    }
    loadFavorites()

    const loadRecent = async () => {
      if (userId) {
        await getRecentFoodIds(userId)
      }
    }
    loadRecent()
  }, [userId])

  const handleToggleFavorite = async (foodId: string) => {
    if (!userId) return
    const result = await toggleFavorite(userId, foodId)
    if (result) {
      setFavoriteIds(prev => [...prev, foodId])
    } else {
      setFavoriteIds(prev => prev.filter(id => id !== foodId))
      if (variant === 'favorite' && onFavoriteToggle) {
        onFavoriteToggle(foodId)
      }
    }
  }

  const handleToggleRecent = async (foodId: string) => {
    if (!userId) return
    await toggleRecent(userId, foodId)
  }

  // Tambahkan pengecekan loading di sini
  if (loading) {
    return (
      <View style={homeStyles.emptyDataContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    )
  }

  if (!data || data.length === 0) {
    return (
      <View style={homeStyles.emptyDataContainer}>
        <Text style={homeStyles.emptyDataText}>
          {isSearching ? (
            <>
              Tidak ada hasil pencarian <Text style={homeStyles.emptyTextActive}>'{searchText}'</Text>
              {variant !== 'favorite' && (
                <>
                  {' '}
                  di kategori <Text style={homeStyles.emptyTextActive}>'{selectedCategory}'</Text>. Coba kategori lain.
                </>
              )}
            </>
          ) : variant === 'favorite' ? (
            'Belum ada makanan di favorite. Yuk explore sekarang!'
          ) : variant === 'recent' ? (
            'Belum ada makanan di Recent Search.'
          ) : (
            `belum ada makanan di ${selectedCategory}`
          ) }
        </Text>
      </View>
    )
  }

  return (
    <>
      {data.map((item: { _id: string; imageUrl: any; title: any; foodCategory: any }, i: React.Key) => {
        const isFavorite = favoriteIds.includes(item._id)
        return (
          <TouchableOpacity
            key={i}
            style={[
              variant === 'horizontal' ? homeStyles.firstDataContainer : favoriteStyles.favoriteFoodContainer,
            ]}
            onPress={() => {
              handleToggleRecent(item._id)
              router.push(`/food/${item._id}`)
            }}
          >
            <ImageBackground contentFit="cover" source={{ uri: String(item.imageUrl) }} style={homeStyles.imageContainer}>
              <View style={homeStyles.firstDataTitle}>
                <View style={homeStyles.firstDataTitleContainer}>
                  <Text style={homeStyles.firstDataTitleText}>
                    {item.foodCategory === 'makanan siap santap' ? 'makanan' : item.foodCategory}
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => handleToggleFavorite(item._id)}
                  style={homeStyles.firstDataFavoButton}
                >
                  <Ionicons
                    style={[homeStyles.firstDataFavoIcon, isFavorite && { color: 'red' }]}
                    name={isFavorite ? 'heart' : 'heart-outline'}
                  />
                </TouchableOpacity>
              </View>
              <View style={homeStyles.firstDataDescContainer}>
                <View>
                  <Text style={homeStyles.firstDataFood}>{item.title}</Text>
                  <View style={homeStyles.miniDescContainer}>
                    <Ionicons style={homeStyles.miniDescIcon} name="fast-food" />
                    <Text style={homeStyles.miniDesc}>•</Text>
                    <Text style={homeStyles.miniDesc}>
                      {item.foodCategory === 'makanan siap santap' ? 'makanan' : item.foodCategory}
                    </Text>
                  </View>
                </View>
                <View style={homeStyles.arrowUpButton}>
                  <Ionicons style={homeStyles.arrowUpButtonIcon} name="paper-plane" />
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        )
      })}
    </>
  )
}

export default FoodCardSection
