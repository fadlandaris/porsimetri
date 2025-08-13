import { StyleSheet, Dimensions } from "react-native"
import { COLORS } from "@/constants/colors"
import { FONTS } from "@/constants/fonts"

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height

export const foodDetailsStyles = StyleSheet.create({
  detailsMainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    // borderWidth: 1
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    overflow: 'hidden',
    zIndex: 10,
  },
  headerImage: {
    width: '100%',
    height: '100%',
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
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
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
    marginTop: 20,
    marginBottom: 10,
    color: COLORS.text,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
},
})