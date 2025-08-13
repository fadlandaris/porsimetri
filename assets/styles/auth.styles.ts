import { StyleSheet, Dimensions, LogBox } from "react-native";
import { COLORS } from "../../constants/colors";
import { FONTS } from "../../constants/fonts";

const { height, width } = Dimensions.get("window");

export const authStyles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background, 
  }, 
  keyboardView: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.ligthPrimary, 
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginBottom: 24,
  },
  loginText: {
    fontSize: 28,
    color: COLORS.text, 
    fontFamily: FONTS.bold,
    marginBottom: 8,
  },
  loginSub: {
    fontSize: 14,
    color: COLORS.textLight,
    fontFamily: FONTS.regular,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS?.medium,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    paddingRight: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  inputIcon: {
    marginRight: 12,
    borderRightWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderColor: COLORS.border,
    color: COLORS.text
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS?.regular,
  },
  eyeIcon: {
    padding: 4,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switch: {
    marginRight: 8,
    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
  },
  rememberText: {
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS.regular,
  },
  signInButton: {
    backgroundColor: COLORS.primary, 
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  signUpButton: {
    backgroundColor: COLORS.primary, 
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 12,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: COLORS.textLight, 
  },
  signInButtonText: {
    fontSize: 14,
    color: COLORS.white,
    fontFamily: FONTS.bold ,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signUpText: {
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS.regular ,
  },
  signUpLink: {
    fontSize: 14,
    color: COLORS.primary, 
    fontFamily: FONTS.semiBold ,
  },
  mascotContainer: {
    alignItems: 'center',
    borderWidth: 1
  },

  // New styles for verify email screen
  verifyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  verifyHeaderContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  verifyTitle: {
    fontSize: 20,
    color: COLORS.text,
    fontFamily: FONTS.bold,
    textAlign: 'center',
    marginBottom: 24,
  },
  emailIconContainer: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.ligthPrimary,
    borderRadius: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  instructionText: {
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS.regular,
    textAlign: 'center',
    marginBottom: 0,
  },
  emailText: {
    fontSize: 14,
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
    textAlign: 'center',
    textDecorationLine: 'underline'
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  codeInput: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    textAlign: 'center',
    fontSize: 24,
    fontFamily: FONTS.bold,
    color: COLORS.text,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  codeInputFocused: {
    borderColor: COLORS.primary,
  },
  codeInputFilled: {
    borderColor: COLORS.primary,
    backgroundColor: '#FFF8E1',
  },
  resendContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 24,
    gap: 4
  },
  resendText: {
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS.regular,
  },
  resendLink: {
    fontSize: 14,
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
  },
  verifyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    marginBottom: 16,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  verifyButtonText: {
    fontSize: 14,
    color: COLORS.white,
    fontFamily: FONTS.bold,
  },
  backButton: {
    backgroundColor: COLORS.ligthPrimary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.ligthPrimary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  backButtonText: {
    fontSize: 14,
    color: COLORS.text,
    fontFamily: FONTS.bold,
  },
});