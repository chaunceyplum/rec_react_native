import React, { useState } from 'react'
import {
  View,
  TextInput,
  Button,
  Text,
  Modal,
  StyleSheet,
  Pressable,
} from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import {
  registerUser,
  authenticateUser,
  selectAuthStatus,
  selectAuthError,
  selectUser,
} from '../redux/slices/authSlice'
// import { DatePickerIOS } from '@react-native-community/datetimepicker'
import DatePicker from 'react-native-date-picker'
import { useEffect } from 'react'

const LoginModal = () => {
  const dispatch = useDispatch()
  const status = useSelector(selectAuthStatus)
  const error = useSelector(selectAuthError)
  const user = useSelector(selectUser)
  const [modalVisible, setModalVisible] = useState(false)
  const [email, setemail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [emergencyContactName, setEmergencyContactName] = useState('')
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('')

  const handleRegister = () => {
    dispatch(
      registerUser({
        firstName,
        lastName,
        email,
        password,
        phoneNumber,
        dateOfBirth,
        emergencyContactName,
        emergencyContactPhone,
      })
    )
  }

  const handleLogin = () => {
    dispatch(
      authenticateUser({
        email,
        password,
      })
    )
  }
  useEffect(() => {
    if (status === 'succeeded') {
      setModalVisible(false)
    }
  }, [status])
  useEffect(() => {
    if (user) {
      setModalVisible(false)
    }
  }, [status])

  return (
    <View style={styles.centeredView}>
      <Button title='Login' onPress={() => setModalVisible(true)} />

      <Modal
        animationType='slide'
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        {error ? (
          <View>
            <Text>error</Text>
          </View>
        ) : (
          <></>
        )}
        {status === 'succeeded' ? (
          <></>
        ) : (
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>Sign Up</Text>
              <TextInput
                placeholder='First Name'
                value={firstName}
                onChangeText={setFirstName}
                style={styles.input}
              />
              <TextInput
                placeholder='Last Name'
                value={lastName}
                onChangeText={setLastName}
                style={styles.input}
              />{' '}
              <TextInput
                placeholder='Phone Number'
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                style={styles.input}
              />
              <TextInput
                placeholder='Date Of Birth  YYYY-MM--DD'
                value={dateOfBirth}
                onChangeText={setDateOfBirth}
                style={styles.input}
              />
              <TextInput
                placeholder='email'
                value={email}
                onChangeText={setemail}
                style={styles.input}
              />
              <TextInput
                placeholder='Password'
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={styles.input}
              />
              <TextInput
                placeholder='Emergency Contact Name'
                value={emergencyContactName}
                onChangeText={setEmergencyContactName}
                style={styles.input}
              />{' '}
              <TextInput
                placeholder='Emergency Contact Phone'
                value={emergencyContactPhone}
                onChangeText={setEmergencyContactPhone}
                style={styles.input}
              />{' '}
              {status === 'failed' ? (
                <Text>
                  {' '}
                  your request has failed! Please fill out each field
                </Text>
              ) : (
                <></>
              )}
              <Pressable
                onPress={handleRegister}
                style={[styles.button, styles.buttonClose]}
              >
                <Text>Register</Text>
              </Pressable>
              <Pressable
                onPress={handleLogin}
                style={[styles.button, styles.buttonClose]}
              >
                <Text>Login</Text>
              </Pressable>
              {status === 'loading' && <Text>Logging in...</Text>}
              {status === 'failed' && (
                <Text style={{ color: 'red' }}>{error}</Text>
              )}
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.textStyle}>Close</Text>
              </Pressable>
            </View>
          </View>
        )}
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: '#e7e7e8',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 5,
    width: '80%',
  },
  input: {
    width: '100%',
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 20,
    marginBottom: 10,
    paddingHorizontal: 10,
    height: 40,
    backgroundColor: '#FF6F3C',
    color: '#fff',
  },
  modalText: {
    marginBottom: 15,
    fontSize: 18,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 15,
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  buttonClose: {
    backgroundColor: '#fff',
    color: '#fff',
  },
  textStyle: {
    color: 'fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
})

export default LoginModal

