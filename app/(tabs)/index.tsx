import { homeStyles } from '@/assets/styles/home.styles'
import CategorySection from '@/components/category'
import FoodCardSection from '@/components/food-card'
import HeaderSection from '@/components/header'
import { foodCategory } from '@/data'
import { Ionicons } from '@expo/vector-icons'
import React, { useEffect, useState } from 'react'
import { KeyboardAvoidingView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebaseConfig'
import { COLORS } from '@/constants/colors'

// 1) Definisikan tipe item dari Firestore agar 'date' dikenali
type FirestoreTimestampLike = { toDate: () => Date } // kompatibel dengan Timestamp
type FoodItem = {
  _id: string
  title?: string
  foodCategory?: string
  // date bisa bermacam format (string/number/Date/Timestamp)
  date?: string | number | Date | FirestoreTimestampLike
  // tambahkan field lain bila ada, mis. img, price, dll
}

function normalizeDate(d: FoodItem['date']): Date | null {
  if (!d) return null
  if (d instanceof Date) return d
  if (typeof d === 'string' || typeof d === 'number') return new Date(d)
  if (typeof d === 'object' && typeof (d as any)?.toDate === 'function') {
    try { return (d as FirestoreTimestampLike).toDate() } catch { return null }
  }
  return null
}

const HomeScreen: React.FC = () => {
  const [allFoodData, setAllFoodData] = useState<FoodItem[]>([])
  const [filteredFoodData, setFilteredFoodData] = useState<FoodItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState('semua')
  const [newFoodData, setNewFoodData] = useState<FoodItem[]>([])
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'foods'))
        const foodList: FoodItem[] = querySnapshot.docs.map(doc => ({
          _id: doc.id,
          ...(doc.data() as Omit<FoodItem, '_id'>),
        }))

        setAllFoodData(foodList)
        setFilteredFoodData(foodList)

        const latestCutoffDate = new Date('2025-07-30')
        const filteredNewData = foodList.filter(item => {
          const itemDate = normalizeDate(item.date)
          return itemDate ? itemDate >= latestCutoffDate : false
        })
        setNewFoodData(filteredNewData)
      } catch (error) {
        console.error('Error fetching food data:', error)
      }
    }

    fetchFoodData()
  }, [])

  const filterFoodData = (category: string, text: string) => {
    const baseList =
      category === 'semua'
        ? allFoodData
        : allFoodData.filter(item => item.foodCategory === category)

    if (text.trim() === '') {
      setFilteredFoodData(baseList)
    } else {
      const filtered = baseList.filter(item =>
        (item.title ?? '').toLowerCase().includes(text.toLowerCase())
      )
      setFilteredFoodData(filtered)
    }
  }

  const handleCategoryPress = (category: string) => {
    setSelectedCategory(category)
    filterFoodData(category, searchText)
  }

  const handleSearch = (text: string) => {
    setSearchText(text)
    filterFoodData(selectedCategory, text)
  }

  const titleFunction = (category: string) => {
    switch (category) {
      case 'semua': return 'Semua Makanan'
      case 'karbohidrat': return 'Karbohidrat'
      case 'protein': return 'Protein'
      case 'sayuran': return 'Sayuran'
      case 'buah': return 'Buah-buahan'
      case 'kue jajanan': return 'Kue dan Jajanan'
      case 'makanan siap santap': return 'Makanan Siap Santap'
      case 'minuman': return 'Minuman'
      case 'alat makan': return 'Alat Makan'
      default: return 'Kategori Lain'
    }
  }

  return (
    <View style={homeStyles.homeContainer}>
      <KeyboardAvoidingView style={homeStyles.keyboardView}>
        <ScrollView contentContainerStyle={homeStyles.scrollContent} showsVerticalScrollIndicator={false}>
          <HeaderSection />

          {/* Search Input */}
          <View style={homeStyles.inputContainer}>
            <TextInput
              style={homeStyles.searchInput}
              placeholder='Search'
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

          {/* new food data */}
          <Text style={homeStyles.foodCardText}>Makanan Terbaru</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={homeStyles.categorySwipe}>
            {/* 2) Sesuaikan props FoodCardSection: gunakan searchText & selectedCategory */}
            <FoodCardSection
              data={newFoodData}
              variant='horizontal'
              searchText={''}
              selectedCategory={selectedCategory}
              isSearching={false}
            />
          </ScrollView>

          {/* CategorySection */} 
          <CategorySection data={foodCategory} onCategoryPress={handleCategoryPress} selected={selectedCategory} />

          {/* Filtered Food Cards */}
          <Text style={homeStyles.foodCardText}>{titleFunction(selectedCategory)}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={homeStyles.categorySwipe}>
            <FoodCardSection
              data={filteredFoodData}
              searchText={searchText}
              variant='horizontal'
              selectedCategory={selectedCategory}
              isSearching={searchText.trim().length > 0}
            />
          </ScrollView>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default HomeScreen
