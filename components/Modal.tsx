// screens/HomeScreen.tsx
import React, { useState } from 'react'
import { Modal, View, Button, StyleSheet } from 'react-native'
import Login from '../components/Login'

const loginScreen = () => {
  const [modalVisible, setModalVisible] = useState(false)

  return (
    <View style={styles.container}>
      <Button title='Open Login Modal' onPress={() => setModalVisible(true)} />

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType='slide'
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <Login onClose={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default loginScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 24,
    alignItems: 'stretch',
  },
})
