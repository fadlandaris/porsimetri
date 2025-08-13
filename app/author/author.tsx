import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { authorStyles } from '@/assets/styles/author.styles'
import { Ionicons } from '@expo/vector-icons'
import { favoriteStyles } from '@/assets/styles/favorite.styles'
import { router } from 'expo-router'
import { homeStyles } from '@/assets/styles/home.styles'
import { COLORS } from '@/constants/colors'
import { Image } from 'expo-image'
import { authorData } from '@/data'

const AuthorSreen = () => {
  const [authorAllData, setAllAuthorData] = useState<any>([])

  useEffect(() => {
    setAllAuthorData(authorData)
  }, [authorData])

  return (
    <View style={authorStyles.authorMainContainer}>
      <ScrollView contentContainerStyle={authorStyles.scrollView}>

       {/* header container  */}
        <View style={favoriteStyles.headerContainer}>
          <TouchableOpacity onPress={() => router.push('/(tabs)/account')} style={homeStyles.favoriteContainer}>
            <Ionicons style={favoriteStyles.favoriteIconScreen} name='arrow-back-outline' />
          </TouchableOpacity>
          <Text style={favoriteStyles.favoriteTitle}>Author</Text>
          <TouchableOpacity style={homeStyles.favoriteContainer}>
            <Ionicons style={[homeStyles.favoriteIcon, {color: COLORS.textLight}]} name='create' />
          </TouchableOpacity>
        </View>

        {/* content author  */}
        <View style={authorStyles.contentAuthorContainer}>
          {authorAllData.map((item, i) => {
            return (
              <View style={authorStyles.authorContainer} key={i}>
                <Image contentFit='cover' style={authorStyles.authorImage} source={item.img}/>
                <View style={{marginTop: 12}}>
                  <Text style={{marginBottom: 8, color: COLORS.primary}}>Politeknik Kesehatan Yogyakarta</Text>

                  <View style={authorStyles.descContainer}>
                    <Text style={authorStyles.descText}>
                      Nama :
                    </Text>
                    <Text style={authorStyles.descValue}>
                      {item.name}
                    </Text>
                  </View>

                  <View style={authorStyles.descContainer}>
                    <Text style={authorStyles.descText}>
                      NIP :
                    </Text>
                    <Text style={authorStyles.descValue}>
                      {item.NIP}
                    </Text>
                  </View>

                  <View style={authorStyles.descContainer}>
                    <Text style={authorStyles.descText}>
                      Nomor HP :
                    </Text>
                    <Text style={authorStyles.descValue}>
                      {item.nomor}
                    </Text>
                  </View>

                  <View style={authorStyles.descContainer}>
                    <Text style={authorStyles.descText}>
                      Email :
                    </Text>
                    <Text style={authorStyles.descValue}>
                      {item.email}
                    </Text>
                  </View>
                  
                </View>
              </View>
            )
          })}
        </View>
      </ScrollView>
    </View>
  )
}

export default AuthorSreen