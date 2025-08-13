import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { homeStyles } from '@/assets/styles/home.styles';
import { Image, type ImageSource } from 'expo-image';

type CategoryItem = {
  category: string;
  img: ImageSource; // tipe sumber gambar untuk expo-image
};

type Props = {
  data: CategoryItem[];
  onCategoryPress: (category: string) => void;
  selected: string;
};

const CategorySection: React.FC<Props> = ({ data, onCategoryPress, selected }) => {
  return (
    <View>
      <Text style={homeStyles.foodCardText}>Categories</Text>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        horizontal
        contentContainerStyle={homeStyles.categorySwipe}
      >
        {data.map((item: CategoryItem, i: number) => {
          const isActive = item.category === selected;
          return (
            <TouchableOpacity
              key={item.category || i.toString()}
              style={[
                homeStyles.categoryContainer,
                isActive && homeStyles.categoryActiveContainer,
              ]}
              onPress={() => onCategoryPress(item.category)}
            >
              <Image
                style={[homeStyles.imgContainer, isActive && homeStyles.imgActiveContainer]}
                contentFit="cover"
                source={item.img}
              />
              <Text
                style={[homeStyles.categoryText, isActive && homeStyles.categoryActiveText]}
              >
                {item.category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default CategorySection;
