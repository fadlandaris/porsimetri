import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, TextInput, Switch } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { useSignIn } from '@clerk/clerk-expo'
import { authStyles } from '@/assets/styles/auth.styles'
import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { COLORS } from '@/constants/colors'

const SignInScreen = () => {
  const router = useRouter()
  const { signIn, setActive, isLoaded } = useSignIn()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please Fill all the fields")
      return
    }

    if (!isLoaded) return
    setLoading(true)

    try {
      const signInResults = await signIn.create({
        identifier: email,
        password: password,
      })

      if (signInResults.status === "complete") {
        await setActive({session: signInResults.createdSessionId})
      } else {
        Alert.alert("Error", "Sign In Failed")
        // console.error(JSON.stringify(signInResults, null, 2))
      }
      
    } catch (error: any) {
      Alert.alert("Error", error.errors?.[0]?.message || "Sign In Failed")
      // console.error(JSON.stringify(error, null, 2))

    } finally {
      setLoading(false)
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
          {/* Header Section */}
          <View style={authStyles.headerContainer}>
            <View style={authStyles.logoContainer}>
              <Image style={{width: 150, height: 75}} contentFit='contain' source={require('../../assets/images/quinoa.png')}/>
            </View>
            <Text style={authStyles.loginText}>
              PorsiMetri
            </Text>
            <Text style={authStyles.loginSub}>
              Welcome Back You've Been Missed!
            </Text>
          </View>

          {/* Form Section */}
          <View style={authStyles.formContainer}>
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
                  placeholder="••••••••"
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

            {/* Remember Me & Forgot Password */}
            <View style={authStyles.optionsContainer}>
              <View style={authStyles.rememberContainer}>
                <Switch
                  value={rememberMe}
                  onValueChange={setRememberMe}
                  thumbColor={rememberMe ? COLORS.white : ''}
                  trackColor={{ false: COLORS.primary , true: COLORS.primary }}
                  style={authStyles.switch}
                />
                <Text style={authStyles.rememberText}>Remember Me</Text>
              </View>
            </View>

            {/* Sign In Button */}
            <TouchableOpacity 
              style={[authStyles.signInButton, loading && authStyles.buttonDisabled]}
              onPress={handleSignIn}
              disabled={loading}
              activeOpacity={0.5}
            >
              <Text style={authStyles.signInButtonText}>
                {loading ? 'Loging in... ⟳' : 'Login'}
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={authStyles.signUpContainer}>
              <Text style={authStyles.signUpText}>Don't have an account? </Text>
              <TouchableOpacity onPress={()=> router.push('/(auth)/sign-up')}>
                <Text style={authStyles.signUpLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
            <Image contentFit='contain' style={{height: 100, width: 200, marginHorizontal: 'auto'}} source={require('../../assets/images/poltekes-logo.png')}/>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default SignInScreen