import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { createBooking, selectBookingStatus, selectBookingError } from '../../redux/slices/bookingSlice'
import { getFacilities, selectFacilities, selectFacilityStatus } from '../../redux/slices/facilitySlice'
import { selectUser } from '../../redux/slices/authSlice'

const getNext7Days = () => {
  const days = []
  const options = { weekday: 'short' } // For 'TUE', 'WED', etc.

  for (let i = 0; i < 7; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)

    const dayNumber = date.getDate()
    const dayName = date.toLocaleDateString('en-US', options).toUpperCase() // 'TUE'

    days.push({
      label: `${dayNumber}\n${dayName}`,
      date: date,
    })
  }

  return days
}

const Explore = () => {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const facilities = useSelector(selectFacilities)
  const bookingStatus = useSelector(selectBookingStatus)
  const bookingError = useSelector(selectBookingError)
  const facilityStatus = useSelector(selectFacilityStatus)
  
  const reservationDates = getNext7Days()
  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(1)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [selectedFacility, setSelectedFacility] = useState('basketball')

  useEffect(() => {
    dispatch(getFacilities())
  }, [dispatch])

  const handleReservation = () => {
    if (user) {
      const selectedDateObj = reservationDates[selectedDate]
      const timeSlot = selectedTimeSlot === 0 ? '10:00 AM - 11:00 AM' : '4:00 PM - 5:00 PM'
      
      dispatch(createBooking({
        userId: user.id,
        facilityId: selectedFacility,
        facilityName: selectedFacility.charAt(0).toUpperCase() + selectedFacility.slice(1),
        date: selectedDateObj.date.toISOString().split('T')[0],
        timeSlot: timeSlot
      }))
      
      setShowConfirmation(true)
      setTimeout(() => {
        setShowConfirmation(false)
      }, 3000)
    }
  }

  return (
    <View style={styles.container}>
      {/* Header with avatar */}
      <View style={styles.header}>
        <Text style={styles.icon}>[≡]</Text>
        <Text style={styles.logo}>🏀 TAP</Text>
        <Image
          source={{ uri: 'https://i.imgur.com/3Q1DqJC.png' }} // avatar or profile icon
          style={styles.avatar}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Greeting */}
        <Text style={styles.greeting}>
          Hi <Text style={styles.bold}>Shane</Text>,
        </Text>
        <Text style={styles.subtitle}>
          Ready to crush today's fitness goals?
        </Text>

        {/* Rental Categories */}
        <Text style={styles.sectionTitle}>Rental categories</Text>
        <View style={styles.categoryRow}>
          <TouchableOpacity 
            style={[styles.categoryButton, selectedFacility === 'basketball' && styles.categoryButtonSelected]}
            onPress={() => setSelectedFacility('basketball')}
          >
            <Text style={styles.categoryIcon}>🏀</Text>
            <Text style={styles.categoryText}>Basketball</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.categoryButton, selectedFacility === 'tennis' && styles.categoryButtonSelected]}
            onPress={() => setSelectedFacility('tennis')}
          >
            <Text style={styles.categoryIcon}>🎾</Text>
            <Text style={styles.categoryText}>Tennis</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.categoryButton, selectedFacility === 'gym' && styles.categoryButtonSelected]}
            onPress={() => setSelectedFacility('gym')}
          >
            <Text style={styles.categoryIcon}>🏋️‍♂️</Text>
            <Text style={styles.categoryText}>Gym</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Picks */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's picks</Text>
          <TouchableOpacity>
            <Text style={styles.explore}>Explore →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardRow}>
          <View style={styles.card}>
            <Image
              source={require('../../assets/images/hoop.png')}
              style={styles.cardImage}
            />
            <Text style={styles.cardLabel}>Basketball</Text>
            <Text style={styles.cardSubtitle}>Outdoor Court #2</Text>
          </View>
          <View style={styles.card}>
            <Image
              source={require('../../assets/images/tennis.png')}
              style={styles.cardImage}
            />
            <Text style={styles.cardLabel}>Pickleball</Text>
            <Text style={styles.cardSubtitle}>Outdoor Court #3</Text>
          </View>
        </View>

        {/* Location Badge */}
        <View style={styles.location}>
          <Text style={styles.locationText}>📍 Indoor Pool 1</Text>
        </View>

        {/* Pool Image */}
        <Image
          source={require('../../assets/images/pool.png')} // Replace with actual image path if hosted
          style={styles.poolImage}
          resizeMode='cover'
        />

        {/* Reservation Date Picker */}
        <View style={{ marginTop: 24 }}>
          <Text style={styles.subheading}>Select a reservation date</Text>
          <View style={styles.dateRow}>
            {reservationDates.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dateButton,
                  selectedDate === index && styles.dateButtonSelected,
                  index < reservationDates.length - 1 && { marginRight: 12 },
                ]}
                onPress={() => setSelectedDate(index)}
              >
                <Text
                  style={[
                    styles.dateText,
                    selectedDate === index && styles.dateTextSelected,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        {/* Time Slot Selector */}
        <View style={{ marginTop: 24 }}>
          <Text style={styles.subheading}>Select a slot time</Text>
                  <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity 
            style={[styles.slotButton, selectedTimeSlot === 0 && styles.slotSelected]}
            onPress={() => setSelectedTimeSlot(0)}
          >
            <Text style={[styles.slotText, selectedTimeSlot === 0 && { color: '#fff' }]}>
              10:00 A.M - 11:00 A.M
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.slotButton, selectedTimeSlot === 1 && styles.slotSelected]}
            onPress={() => setSelectedTimeSlot(1)}
          >
            <Text style={[styles.slotText, selectedTimeSlot === 1 && { color: '#fff' }]}>
              4:00 P.M - 5:00 P.M
            </Text>
          </TouchableOpacity>
        </View>
        </View>

        {/* Make a Reservation Button */}
        <TouchableOpacity 
          style={[styles.reserveButton, bookingStatus === 'loading' && styles.reserveButtonDisabled]}
          onPress={handleReservation}
          disabled={bookingStatus === 'loading'}
        >
          <Text style={styles.reserveText}>
            {bookingStatus === 'loading' ? 'Creating reservation...' : 'Make a reservation'}
          </Text>
        </TouchableOpacity>

        {/* Error Message */}
        {bookingError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{bookingError}</Text>
          </View>
        )}

        {/* Confirmation Message */}
        {showConfirmation && (
          <View style={styles.confirmationContainer}>
            <Text style={styles.confirmationText}>
              ✅ Reservation confirmed for {reservationDates[selectedDate].label} at {selectedTimeSlot === 0 ? '10:00 AM' : '4:00 PM'}!
            </Text>
          </View>
        )}

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          By proceeding, you acknowledge and agree to our terms and
          conditions—booking will be confirmed upon completion.
        </Text>
      </ScrollView>
    </View>
  )
}

export default Explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  icon: {
    fontSize: 24,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  greeting: {
    fontSize: 26,
    marginBottom: 6,
  },
  bold: {
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    color: '#333',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6F3C',
    marginBottom: 10,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  categoryButton: {
    backgroundColor: '#F8F8F8',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    width: '30%',
  },
  categoryButtonSelected: {
    backgroundColor: '#FF6F3C',
  },
  categoryIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  explore: {
    fontSize: 14,
    color: '#777',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 8,
    width: '48%',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 14,
    color: '#FF6F3C',
    fontWeight: 'bold',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#333',
  },
  location: {
    backgroundColor: '#eee',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 24,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '500',
  },
  poolImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  subheading: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 12,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateButton: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  dateButtonSelected: {
    backgroundColor: '#F97316',
  },
  dateText: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  dateTextSelected: {
    color: '#fff',
  },
  slotButton: {
    backgroundColor: '#E5E7EB',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginRight: 12,
  },
  slotSelected: {
    backgroundColor: '#F97316',
  },
  slotText: {
    fontWeight: '500',
  },
  reserveButton: {
    backgroundColor: '#000',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  reserveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  reserveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  disclaimer: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 12,
  },
  confirmationContainer: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    alignItems: 'center',
  },
  confirmationText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: '#ff6b6b',
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    alignItems: 'center',
  },
  errorText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
})
