import React, { useState } from 'react'
import {
  View,
  TextInput,
  Button,
  Text,
  Modal,
  StyleSheet,
  Pressable,
  TouchableOpacity,
} from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import {
  logout,
  selectAuthStatus,
  selectAuthError,
  selectUser,
} from '../redux/slices/authSlice'
// import { DatePickerIOS } from '@react-native-community/datetimepicker'
import DatePicker from 'react-native-date-picker'
import { useEffect } from 'react'
import { Dimensions } from 'react-native'

const screenHeight = Dimensions.get('window').height

const WelcomeBack = () => {
  const dispatch = useDispatch()
  const status = useSelector(selectAuthStatus)
  const error = useSelector(selectAuthError)
  const user = useSelector(selectUser)
  console.log(user)
  return (
    <View style={styles.formContainer}>
      <Text style={styles.titleOrange}>Welcome back!</Text>
      <Text style={styles.titleBlack}>{user.firstName || 'User'}</Text>
      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={() => dispatch(logout())}
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    resizeMode: 'cover',
  },
  logoContainer: {
    marginTop: 80,
    marginLeft: 30,
  },
  titleWhite: {
    fontSize: 56,
    color: '#fff',
    fontWeight: 'bold',
  },
  titleBlack: {
    fontSize: 56,
    color: '#000',
    fontWeight: 'bold',
  },
  titleOrange: {
    fontSize: 56,
    color: '#FF6F3C',
    fontWeight: 'bold',
    marginRight: 8,
  },
  centerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  formContainer: {
    backgroundColor: '#fff',
    // marginTop: '50%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    alignItems: 'center',
    height: screenHeight * 0.7,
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
  logoutButton: {
    backgroundColor: '#FF6F3C',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginTop: 30,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
})

export default WelcomeBack
