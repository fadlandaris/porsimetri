import { COLORS } from "@/constants/colors";
import { FONTS } from "@/constants/fonts";
import { StyleSheet } from "react-native";
import { Dimensions } from "react-native";

const windowWidth = Dimensions.get('window').width

export const favoriteStyles = StyleSheet.create({
  favoriteContainer: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8
  },
  headerContainer: {
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  favoriteTitle: {
    fontSize: 16,
    color: COLORS.text,
    fontFamily: FONTS.bold
  },
  favoriteIconScreen: {
    color: COLORS.text,
    fontSize: 16,
  },
  inputContainer: {
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  foodCardText: {
    fontSize: 16,
    color: COLORS.text,
    fontFamily: FONTS.bold,
    marginBottom: 16,
  },
  favoriteFoodContainer: {
    borderRadius: 24,
    height: 250,
    width: windowWidth - 32,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative',
    marginBottom: 16,
  },
})