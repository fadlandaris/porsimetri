import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Dimensions,
  StyleSheet,
} from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebaseConfig'
import { COLORS } from '@/constants/colors'
import { FONTS } from '@/constants/fonts'

const HEADER_HEIGHT = 350

const FoodDetailsScreen = () => {
  const router = useRouter()
  const { id } = useLocalSearchParams()

  const [foodItem, setFoodItem] = useState<any>(null)
  const [loading,   setLoading]   = useState(true)

  const scrollY = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const fetchFoodDetail = async () => {
      try {
        if (!id) return
        const ref = doc(db, 'foods', id as string)
        const snap = await getDoc(ref)
        setFoodItem(snap.exists() ? { _id: snap.id, ...snap.data() } : null)
      } catch (e) {
        console.error('Error fetching food detail:', e)
      } finally {
        setLoading(false)
      }
    }
    fetchFoodDetail()
  }, [id])

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.text} />
      </View>
    )
  }

  if (!foodItem) {
    return (
      <View style={styles.centered}>
        <Text>Tidak Ada Data</Text>
      </View>
    )
  }

  // animations
  const headerHeight = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT],
    outputRange: [HEADER_HEIGHT, 0],
    extrapolate: 'clamp',
  })

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, HEADER_HEIGHT / 2, HEADER_HEIGHT],
    outputRange: [1, 0.3, 0],
    extrapolate: 'clamp',
  })

  const imageScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.2, 1],
    extrapolate: 'clamp',
  })

  return (
    <View style={styles.screen}>

      {/* HEADER IMAGE (absolute) */}
      <Animated.View style={[styles.header, { height: headerHeight, opacity: headerOpacity }]}>
        <Animated.Image
          source={{ uri: foodItem.imageUrl }}
          style={[styles.headerImage, { transform: [{ scale: imageScale }] }]}
          resizeMode="cover"
        />

        {/* TOP BUTTONS */}
        <View style={styles.navButtons}>
          <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={16} color={COLORS.text} />
          </TouchableOpacity>
          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="heart" size={16} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* RED CONTAINER WITH TOP RADIUS */}
      {/* <ScrollView style={{}}> */}
          <Animated.ScrollView
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: HEADER_HEIGHT  }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        {/* WHITE CARD CONTENT (no radius) */}
        <View style={styles.contentSection}>
          {/* header info */}
          <View style={styles.headerInfo}>
            <View>
              <Text style={styles.title}>{foodItem.title}</Text>
              <Text style={styles.titleCategory}>{foodItem.foodCategory}</Text>
            </View>
            <View style={styles.rating}>
              <Ionicons name="fast-food" size={24} color={COLORS.primary} />
            </View>
          </View>
          
          {/* deskripsi  */}
          <View>
            {foodItem.descriptions.map((item: any, i: any) => {
              return (
                <View key={i} style={styles.descContainer}>
                  <Text>{item.desc}</Text>
                  <Text style={{color: COLORS.primary}}>{item.value}</Text>
                </View>
              )
            })}
          </View>
          <View style={{ height: 80 }} />
        </View>
      </Animated.ScrollView>
      {/* </ScrollView> */}
    </View>
  )
}

export default FoodDetailsScreen

// ====== STYLES ======
const { width } = Dimensions.get('window')

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // header (image)
  header: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    overflow: 'hidden',
    zIndex: 10,
  },
  headerImage: {
    width: '100%',
    height: '100%',
    borderBottomEndRadius: 24,
    borderBottomStartRadius: 24,
  },
  navButtons: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconButton: {
    backgroundColor: COLORS.background,
    width: 35,
    height: 35,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // white content card (no radius)
  contentSection: {
    backgroundColor: COLORS.background,
    padding: 16,
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    color: COLORS.text,
    fontFamily: FONTS.bold,
    textTransform: 'capitalize',
  },
  titleCategory: {
    color: COLORS.textLight,
    fontSize: 16,
    fontFamily: FONTS.regular
  },
  descContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    padding: 16,
    // borderWidth: 1,
    borderRadius: 24,
    backgroundColor: COLORS.inputBackground
  },
  author: {
    fontSize: 14,
    color: 'gray',
    marginTop: 4,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 12,
    color: COLORS.text,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
  },
})
