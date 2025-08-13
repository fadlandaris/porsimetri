import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { homeStyles } from '@/assets/styles/home.styles'
import { Image } from 'expo-image'
import { recentStyles } from '@/assets/styles/recent.styles'
import { router } from 'expo-router'

const HeroSection = ({variant} : {variant: boolean}) => {

  return (
    <View style={[variant ? recentStyles.heroContainer : homeStyles.heroContainer]}>
      <Image style={homeStyles.heroImage} contentFit='contain' source={require('../assets/images/sushi.png')}/>
      <View>
        <Text style={homeStyles.heroMainText}>Jadi Hari yang Baik !</Text>
        <Text style={homeStyles.heroSubText}>Eksplor semua makanan</Text>
        <View style={homeStyles.heroSubContainer}>
          <Text style={homeStyles.heroSubSymbol}>240+</Text>
          <Text style={homeStyles.heroSubText}>makanan</Text>
        </View>
      </View>
      <TouchableOpacity style={homeStyles.heroButton} onPress={()=> router.push('/(tabs)')}>
        <Text style={homeStyles.heroText}>Eksplor</Text>
      </TouchableOpacity>
    </View>
  )
}

export default HeroSection