import { FONTS } from "@/constants/fonts";
import { COLORS } from "@/constants/colors";
import { StyleSheet, Dimensions } from "react-native";

const windowWidth = Dimensions.get('window').width;

export const recentStyles = StyleSheet.create({
  recentMainContainer: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollView: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  heroContainer: {
    height: 200,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    position: 'relative',
    padding: 16,
    justifyContent: 'space-between',
    marginBottom: 16,
    overflow: 'hidden'
  },
  deleteRecentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.inputBackground
  },
  deleteRecentText: {
    fontSize: 14,
    fontFamily: FONTS.semiBold,
    color: COLORS.red
  }
})
