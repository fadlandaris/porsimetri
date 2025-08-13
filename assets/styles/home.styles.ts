import { StyleSheet } from "react-native";
import { COLORS } from "@/constants/colors";
import { FONTS } from "@/constants/fonts";
import { Dimensions } from "react-native";

const windowWidth = Dimensions.get('window').width

export const homeStyles = StyleSheet.create({
  homeContainer: {
    backgroundColor: COLORS.background,
    flex: 1
  },
  keyboardView: {
    flex: 1,
    paddingLeft: 16,
    paddingVertical: 8
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingRight: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  locationText: {
    fontFamily: FONTS.regular,
    color: COLORS.text,
    fontSize: 14
  },
  welcomeText: {
    fontSize: 16,
    fontFamily: FONTS.bold,
    color: COLORS.text
  },
  favoriteContainer: {
    width: 45,
    height: 45,
    borderRadius: 200,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative'
  },
  favoriteIcon: {
    fontSize: 20,
    color: COLORS.red
  },
  favoriteCount: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 18,
    height: 18,
    position: 'absolute',
    backgroundColor: COLORS.primary,
    borderRadius: 100,
    bottom: 0,
    right: 0
  },
  favoriteCountText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
    fontSize: 10
  },
  inputContainer: {
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
    marginRight: 16,
  },
  searchInput: {
    fontFamily: FONTS.medium,
    fontSize: 14,
    paddingLeft: 45,
    paddingRight: 130,
    paddingVertical: 16,
    backgroundColor: COLORS.inputBackground,
    borderRadius: 24,
    color: COLORS.text
  },
  searchIcon: {
    fontSize: 20,
    position: 'absolute',
    top: '32%',
    left: 16,
    // transform: [{ translateY: -9 }],
    color: COLORS.textLight
  },
  filterContainer: {
    backgroundColor: COLORS.primary,
    position: 'absolute',
    right: 0,
    top: '50%',
    transform: [{ translateY: '-50%' }],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 16,
    padding: 2,
    borderRadius: 24
  },
  filterText: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.white
  },
  iconContainer: {
    backgroundColor: COLORS.background,
    padding: 15,
    borderRadius: 24
  },
  inputIcon: {
    fontSize: 16,
    color: COLORS.text
  },
  heroContainer: {
    height: 200,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    position: 'relative',
    padding: 16,
    justifyContent: 'space-between',
    marginBottom: 16,
    marginRight: 16,
    overflow: 'hidden'
  },
  heroImage: {
    width: 400,
    height: 200,
    position: 'absolute',
    right: -140,
    bottom: -16
  },
  heroMainText: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.white,
    marginBottom: 12
  },
  heroSubText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.white,
    marginBottom: 2,
  },
  heroSubContainer: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center'
  },
  heroSubSymbol: {
    fontFamily: FONTS.bold,
    color: COLORS.white,
    fontSize: 16
  },
  heroButton: {
    width: 120,
    height: 40,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center'
  },
  heroText: {
    fontFamily: FONTS.bold,
    fontSize: 12,
    color: COLORS.text
  },
  categorySwipe: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 16,
    paddingRight: 16,
    // borderWidth: 1,
    borderRadius: 24
  },
  categoryContainer : {
    backgroundColor: COLORS.inputBackground,
    padding: 4,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    gap: 8
  },
  categoryActiveContainer: {
    backgroundColor: COLORS.primary,
    padding: 4,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    gap: 8
  },
  imgContainer: {
    backgroundColor: COLORS.primary,
    width: 50,
    height: 50,
    borderRadius: 24
  },
  imgActiveContainer: {
    backgroundColor: COLORS.background,
    width: 50,
    height: 50,
    borderRadius: 24
  },
  categoryText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    textTransform: 'capitalize',
    color: COLORS.text
  },
  categoryActiveText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    textTransform: 'capitalize',
    color: COLORS.white
  },
  foodCardText: {
    fontSize: 16,
    color: COLORS.text,
    fontFamily: FONTS.bold,
    marginBottom: 16,
    marginRight: 16
  },
  gridScrollView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between', 
  },
  emptyDataContainer: {
    width: windowWidth - 32,
    height: 100,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyDataText: {
    fontFamily: FONTS.regular,
    color: COLORS.textLight,
    textAlign: 'center',
    fontSize: 14,
    marginHorizontal: 12,
  },
  emptyTextActive: {
    fontFamily: FONTS.regular,
    color: COLORS.text,
    textAlign: 'center',
    fontSize: 14,
    marginHorizontal: 12
  },
  buttonFoodDetails: {
    borderWidth: 1,
    height: 250,
  },
  firstDataContainer: {
    borderRadius: 24,
    height: 250,
    width: windowWidth - 80,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    position: 'relative'
  },
  imageContainer: {
    justifyContent: 'space-between',
    position: 'absolute',
    inset: 0
  },
  firstDataTitle: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  firstDataTitleContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  firstDataTitleText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.text,
    fontSize: 12,
  },
  firstDataFavoButton: {
    width: 35,
    height: 35,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center'
  },
  firstDataFavoIcon: {
    fontSize: 16,
    color: COLORS.textLight
  },
  firstDataDescContainer: {
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    padding: 16,
    borderTopStartRadius: 24,
    borderTopEndRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  firstDataFood: {
    color: COLORS.text,
    fontFamily: FONTS.bold,
    fontSize: 14,
    textTransform: 'capitalize',
    marginBottom: 4,
  },
  miniDescContainer: {
    flexDirection: 'row',
    alignItems:'center',
    gap: 4
  },
  miniDescIcon: {
    fontSize: 16,
    color: COLORS.textLight
  },
  miniDesc: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textLight,
    textTransform: 'capitalize'
  },
  arrowUpButton: {
    width: 35,
    height: 35,
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center'
  },
  arrowUpButtonIcon: {
    color: COLORS.white,
    fontSize: 14
  }
})