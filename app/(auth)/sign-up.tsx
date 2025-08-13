import { View, Text, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, Switch, ScrollView, Alert } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { useSignUp } from '@clerk/clerk-expo'
import { authStyles } from '@/assets/styles/auth.styles'
import { Image } from 'expo-image'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '@/constants/colors'
import VerifyEmailScreen from './verify-email'

const SignUpScreen = () => {
  const router = useRouter()
  const {isLoaded, signUp} = useSignUp()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [pendingVerification, setPendingVerification] = useState(false)

  const handleSignup = async () => {
    if (!email || !username || !password) {
      Alert.alert("Error", "Please Fill all the fields")
      return
    }
    if (password.length < 8) {
      Alert.alert("Error", "Password must be atleast 8 characters")
      return
    }

    if (!isLoaded) return;
    setLoading(true)

    try {
      await signUp.create({ emailAddress: email, password: password, username: username })
      await signUp.prepareEmailAddressVerification({strategy: 'email_code'})
      setPendingVerification(true)

    } catch(error: any) {
      Alert.alert("Error", error.errors?.[0]?.message || "Failed to crate account")
      console.error(JSON.stringify(error, null, 2))

    } finally {
      setLoading(false)
    }
  }

  if (pendingVerification) return <VerifyEmailScreen email={email} onBack={() => setPendingVerification(false)}/>

  return (
     <View style={authStyles.mainContainer}>
      <KeyboardAvoidingView 
        style={authStyles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
       >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header Section */}
          <View style={authStyles.headerContainer}>
            <View style={authStyles.logoContainer}>
              <Image style={{width: 150, height: 75}} contentFit='contain' source={require('../../assets/images/quinoa.png')}/>
            </View>
            <Text style={authStyles.loginText}>
              PorsiMetri
            </Text>
            <Text style={authStyles.loginSub}>
              Let's Create You an Account!
            </Text>
          </View>

          {/* Form Section */}
          <View style={authStyles.formContainer}>
            {/* username Input */}
            <View style={authStyles.inputContainer}>
              <Text style={authStyles.inputLabel}>Username</Text>
              <View style={authStyles.inputWrapper}>
                <Ionicons 
                  name="person-outline" 
                  size={20} 
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.textInput}
                  placeholder="Username"
                  placeholderTextColor={COLORS.textLight}
                  value={username}
                  onChangeText={setUsername}
                  keyboardType="default"
                  autoCapitalize="none"
                  autoComplete="additional-name"
                />
              </View>
            </View>

            {/* Email Input */}
            <View style={authStyles.inputContainer}>
              <Text style={authStyles.inputLabel}>Email</Text>
              <View style={authStyles.inputWrapper}>
                <Ionicons 
                  name="mail-outline" 
                  size={20} 
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={authStyles.textInput}
                  placeholder="example@gmail.com"
                  placeholderTextColor={COLORS.textLight}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={authStyles.inputContainer}>
              <Text style={authStyles.inputLabel}>Password</Text>
              <View style={authStyles.inputWrapper}>
                <Ionicons 
                  name="lock-closed-outline" 
                  size={20} 
                  style={authStyles.inputIcon}
                />
                <TextInput
                  style={[authStyles.textInput, { flex: 1 }]}
                  placeholder="min 8 Characters"
                  placeholderTextColor={COLORS.textLight}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoComplete="password"
                />
                <TouchableOpacity
                  style={authStyles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons 
                    name={showPassword ? "eye-outline" : "eye-off-outline"} 
                    size={20} 
                    color={COLORS.textLight}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Sign In Button */}
            <TouchableOpacity 
              style={[authStyles.signUpButton, loading && authStyles.buttonDisabled]}
              onPress={handleSignup}
              disabled={loading}
              activeOpacity={0.5}
            >
              <Text style={authStyles.signInButtonText}>
                {loading ? 'Creating... ⟳' : 'Create Account'}
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={authStyles.signUpContainer}>
              <Text style={authStyles.signUpText}>Already have an account? </Text>
              <TouchableOpacity 
              onPress={() => router.back()}
              >
                <Text style={authStyles.signUpLink}>Login</Text>
              </TouchableOpacity>
            </View>
            <Image contentFit='contain' style={{height: 100, width: 200, marginHorizontal: 'auto'}} source={require('../../assets/images/poltekes-logo.png')}/>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default SignUpScreen