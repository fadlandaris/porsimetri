import { StyleSheet } from "react-native";
import { COLORS } from "@/constants/colors";
import { FONTS } from "@/constants/fonts";

export const tabsStyles = StyleSheet.create({
  tabsStyle : {
    backgroundColor: COLORS.background,
    borderTopColor: COLORS.border,
    height: 100,
    paddingTop: 12,
    paddingBottom: 0
  },
  tabsScreen : {
    fontFamily: FONTS.medium,
  },
})