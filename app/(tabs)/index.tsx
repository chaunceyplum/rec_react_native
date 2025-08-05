import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native'
// import LinearGradient from 'react-native-linear-gradient'
// import Icon from 'react-native-vector-icons/Ionicons'
// import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { Input, Icon } from '@rneui/themed'
import { ThemeProvider, createTheme } from '@rneui/themed'
import { Card } from '@rneui/themed'
import { Button } from '@rneui/base'
import { LoginScreen } from '../../components/Modal'
import LoginModal from '@/components/Login'
import WelcomeBack from '@/components/WelcomeBack'

import {
  authenticateUser,
  selectAuthStatus,
  selectAuthError,
  selectUser,
} from '../../redux/slices/authSlice'
import { useDispatch, useSelector } from 'react-redux'
const theme = createTheme({
  lightColors: {
    primary: '#e7e7e8',
  },
  darkColors: {
    primary: '#000',
  },
  mode: 'light',
})

export default function HomeScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogged, setLogin] = useState(false)
  const dispatch = useDispatch()
  const status = useSelector(selectAuthStatus)
  const error = useSelector(selectAuthError)
  const user = useSelector(selectUser)

  return (
    <ThemeProvider theme={theme}>
      <ImageBackground
        source={require('../../assets/images/homescreen.png')}
        style={styles.container}
        resizeMode='cover'
      >
        <View style={styles.content}>
          <View style={styles.logoContainer}>
            <Text style={styles.titleWhite}>Hudson</Text>
            <Text style={styles.titleWhite}>Recreational</Text>
            <View style={styles.centerTitleContainer}>
              <Text style={styles.titleOrange}>Center</Text>
            </View>
          </View>

          {/* Pushes the form to the bottom */}
          <View style={styles.spacer} />

          {user && Object.keys(user).length > 0 ? (
            <WelcomeBack />
          ) : (
            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Icon
                  name='mail-outline'
                  size={18}
                  color='#fff'
                  style={styles.icon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder='E-MAIL ADDRESS'
                  placeholderTextColor='#fff'
                  value={email}
                  onChangeText={setEmail}
                  keyboardType='email-address'
                  autoCapitalize='none'
                />
              </View>

              <View style={styles.inputContainer}>
                <Icon
                  name='key-outline'
                  size={18}
                  color='#fff'
                  style={styles.icon}
                />
                <TextInput
                  style={styles.textInput}
                  placeholder='PASSWORD'
                  placeholderTextColor='#fff'
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={true}
                />
              </View>

              <TouchableOpacity 
                style={styles.loginButton}
                onPress={() => {
                  if (email && password) {
                    dispatch(authenticateUser({
                      email,
                      password
                    }))
                  }
                }}
              >
                <Text style={styles.loginButtonText}>LOGIN</Text>
              </TouchableOpacity>

              <Text style={styles.orText}>Or sign in with</Text>

              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialIcon}>G</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialIcon}>f</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialIcon}>🍎</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.signupText}>
                Don't have an account?
                <LoginModal />
              </Text>

              <Text style={styles.policyText}>
                By continuing you agree to our{' '}
                <Text style={styles.linkText}>Terms</Text> &{' '}
                <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>
            </View>
          )}
        </View>
      </ImageBackground>
    </ThemeProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  spacer: {
    flex: 1, // pushes formContainer to bottom
  },

  logoContainer: {
    marginTop: 80,
    marginLeft: 30,
  },
  titleWhite: {
    fontSize: 48,
    color: '#fff',
    fontWeight: 'bold',
  },
  titleOrange: {
    fontSize: 48,
    color: '#FF6F3C',
    fontWeight: 'bold',
    marginRight: 8,
  },
  centerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  formContainer: {
    height: '65%', // 50% of screen
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  inputContainer: {
    backgroundColor: '#FF6F3C',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 25,
    width: '100%',
    marginVertical: 8,
    justifyContent: 'flex-end', // pushes children to bottom
  },
  icon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: '#FF6F3C',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginTop: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  orText: {
    marginTop: 20,
    color: '#333',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
    width: '100%',
  },
  socialButton: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
  },
  socialIcon: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  signupText: {
    marginTop: 8,
    fontSize: 14,
    color: '#333',
  },
  linkText: {
    color: '#FF6F3C',
    fontWeight: '600',
  },
  policyText: {
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
  },
})
