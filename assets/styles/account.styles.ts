import { FONTS } from "@/constants/fonts";
import { COLORS } from "@/constants/colors";
import { StyleSheet } from "react-native";
import { Colors } from "react-native/Libraries/NewAppScreen";

export const accountStyles = StyleSheet.create({
  accountMainContainer: {
    flex: 1,
    backgroundColor: COLORS.background
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    position: 'relative',
  },
  locationText: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.textLight
  },
  profileContainer: {
    width: 45,
    height: 45,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  profilePicture: {
    position: 'absolute',
    inset: 0,
  },
  logoutContainer: {
    borderRadius: 200,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 50,
    right: 0,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  logoutText: {
    color: COLORS.red,
    fontFamily: FONTS.regular,
    fontSize: 12,
  },
  accountText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
  },
  accountOptionContainer: {
    borderTopWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
  },
  accountOptionLastContainer: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 24,
  },
  accountContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center'
  },
  iconContainer: {
    width: 35, 
    height: 35, 
    backgroundColor: COLORS.primary, 
    borderRadius: 24, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center'
  },
  accountTitle: {
    fontSize: 14,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    textTransform: 'capitalize'
  },
  accountDesc: {
    fontSize: 13,
    color: COLORS.textLight,
    fontFamily: FONTS.regular
  }
})