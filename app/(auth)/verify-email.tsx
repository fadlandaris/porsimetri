import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, TextInput, TouchableOpacity } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'
import { useSignUp } from '@clerk/clerk-expo'
import { authStyles } from '@/assets/styles/auth.styles'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '@/constants/colors'
import { Image } from 'expo-image'
import { router } from 'expo-router'

const VerifyEmailScreen = ({email, onBack} : {email:string, onBack: any}) => {
  const { isLoaded, signUp, setActive } = useSignUp()

  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [focusedInput, setFocusedInput] = useState(0)
  
  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null)
  ]

  useEffect(() => {
    // Focus first input when component mounts
    inputRefs[0]?.current?.focus()
  }, [])

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...code]
    newCode[index] = text
    setCode(newCode)

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs[index + 1]?.current?.focus()
      setFocusedInput(index + 1)
    }
  }

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1]?.current?.focus()
      setFocusedInput(index - 1)
    }
  }

  const handleVerification = async () => {
    const verificationCode = code.join('')
    if (verificationCode.length !== 6) {
      Alert.alert("Error", "Please enter the complete 6-digit code")
      return
    }

    if (!isLoaded) return
    setLoading(true)
    
    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({code: verificationCode})
      if (signUpAttempt.status === 'complete') {
        await setActive({session: signUpAttempt.createdSessionId})
      } else {
        Alert.alert("Error", "Verification failed, please try again")
        console.error(JSON.stringify(signUpAttempt, null, 2))
      }

    } catch(error: any) {
      Alert.alert("Error", error.errors?.[0]?.message || "Verification Failed")
      console.error(JSON.stringify(error, null, 2))

    } finally {
      setLoading(false)
    }
  }

  const handleResendCode = async () => {
    try {
      await signUp?.prepareEmailAddressVerification()
      Alert.alert("Success", "Verification code has been resent to your email")
    } catch (error: any) {
      Alert.alert("Error", error.errors?.[0]?.message || "Failed to resend code")
    }
  }

  return (
    <View style={authStyles.mainContainer}>
      <KeyboardAvoidingView  
        style={authStyles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={authStyles.verifyContainer}>
            
              {/* Header with Title */}
              <View style={authStyles.verifyHeaderContainer}>
                <Text style={authStyles.verifyTitle}>Verify Your Email</Text>
                
                {/* Email Icon */}
                <View style={authStyles.emailIconContainer}>
                  <Image style={{width: 300, height: 150}} contentFit='contain' source={require('../../assets/images/email.png')}/>
                </View>

                {/* Instructions */}
                <Text style={authStyles.instructionText}>
                  Please Enter The 6 Digit Code Sent To
                </Text>
                <Text style={authStyles.emailText}>{email}</Text>
              </View>

              {/* Code Input Fields */}
              <View style={authStyles.codeContainer}>
                {code.map((digit, index) => (
                  <TextInput
                    key={index}
                    ref={inputRefs[index]}
                    style={[
                      authStyles.codeInput,
                      focusedInput === index && authStyles.codeInputFocused,
                      digit && authStyles.codeInputFilled
                    ]}
                    value={digit}
                    onChangeText={(text) => handleCodeChange(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    onFocus={() => setFocusedInput(index)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    autoCapitalize='none'
                  />
                ))}
              </View>

              {/* Resend Code */}
              <TouchableOpacity 
                style={authStyles.resendContainer} 
                onPress={handleResendCode}
                disabled={loading}
              > 
              <Text style={authStyles.resendText}>
                Not receiving the code?
              </Text>
              <Text style={authStyles.resendLink}>
                Resend Code
              </Text>
              </TouchableOpacity>

              {/* Verify Button */}
              <TouchableOpacity 
                style={[
                  authStyles.verifyButton, 
                  loading && authStyles.buttonDisabled
                ]} 
                onPress={handleVerification}
                disabled={loading || code.join('').length !== 6}
              >
                <Text style={authStyles.verifyButtonText}>
                  {loading ? 'Verifying... ⟳' : 'Verify Now'}
                </Text>
              </TouchableOpacity>

              {/* back to signup  */}
              <TouchableOpacity onPress={onBack} style={authStyles.backButton}>
                <Text style={authStyles.backButtonText}>
                  Go Back
                </Text>
              </TouchableOpacity>

              <Image contentFit='contain' style={{height: 100, width: 200, marginHorizontal: 'auto'}} source={require('../../assets/images/poltekes-logo.png')}/>
            </View>
          </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default VerifyEmailScreen