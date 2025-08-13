import { COLORS } from "@/constants/colors"
import { FONTS } from "@/constants/fonts"
import { StyleSheet } from "react-native"

export const authorStyles = StyleSheet.create({
  authorMainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  contentAuthorContainer: {
    
  },
  authorContainer: {
    marginBottom: 32,
  },
  authorImage: {
    width: '100%',
    height: 500,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 24,
  },
  descContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 4,
  },
  descText: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.text,
  },
  descValue: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.text,
  }
})