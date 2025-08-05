import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native'

const User = () => {
  const [selectedTab, setSelectedTab] = useState('Monthly')
  const [checkInCount, setCheckInCount] = useState(12)
  const [showBarcode, setShowBarcode] = useState(false)

  const renderBarcode = () => {
    const bars = [
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
      { width: 4, gap: 2 },
      { width: 2, gap: 2 },
    ]

    return (
      <View style={styles.barcodeContainer}>
        {bars.map((bar, index) => (
          <View key={index} style={styles.barcodeRow}>
            <View style={[styles.bar, { width: bar.width }]} />
            <View style={[styles.gap, { width: bar.gap }]} />
          </View>
        ))}
      </View>
    )
  }

  const renderCalendar = () => {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const checkedDays = [2, 4, 7] // Days 2, 4, and 7 are checked

    // Calendar data for the month
    const calendarData = [
      [29, 30, 1, 2, 3, 4, 5],
      [6, 7, 8, 9, 10, 11, 12],
      [13, 14, 15, 16, 17, 18, 19],
      [20, 21, 22, 23, 24, 25, 26],
      [27, 28, 29, 30, 31, 1, 2],
    ]

    return (
      <View style={styles.calendarContainer}>
        {/* Days of week header */}
        <View style={styles.weekHeader}>
          {daysOfWeek.map((day, index) => (
            <Text key={index} style={styles.dayHeader}>
              {day}
            </Text>
          ))}
        </View>

        {/* Calendar grid */}
        {calendarData.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.weekRow}>
            {week.map((day, dayIndex) => {
              const isChecked = checkedDays.includes(day)
              const isCurrentMonth =
                !(weekIndex === 0 && day > 20) && !(weekIndex === 4 && day < 10)

              return (
                <View key={dayIndex} style={styles.dayContainer}>
                  <View
                    style={[styles.dayCircle, isChecked && styles.checkedDay]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        !isCurrentMonth && styles.otherMonthText,
                        isChecked && styles.checkedDayText,
                      ]}
                    >
                      {day}
                    </Text>
                  </View>
                </View>
              )
            })}
          </View>
        ))}
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle='dark-content' backgroundColor='#FF6B42' />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
          <View style={styles.menuLine} />
        </TouchableOpacity>

        <View style={styles.basketballIcon}>
          <View style={styles.basketballHoop} />
          <View style={styles.basketballNet} />
        </View>

        <TouchableOpacity style={styles.notificationButton}>
          <View style={styles.bellIcon} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>Your fitness journey starts here!</Text>
        
        {/* Check-in Stats */}
        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>This Month's Check-ins</Text>
          <Text style={styles.statsNumber}>{checkInCount}</Text>
          <TouchableOpacity 
            style={styles.checkInButton}
            onPress={() => setCheckInCount(checkInCount + 1)}
          >
            <Text style={styles.checkInButtonText}>Check In Today</Text>
          </TouchableOpacity>
        </View>

        {/* Barcode Section */}
        <TouchableOpacity 
          style={styles.barcodeCard}
          onPress={() => setShowBarcode(!showBarcode)}
        >
          {showBarcode ? renderBarcode() : (
            <View style={styles.barcodePlaceholder}>
              <Text style={styles.barcodePlaceholderText}>Tap to show barcode</Text>
            </View>
          )}
          <Text style={styles.barcodeNumber}>253146987</Text>
        </TouchableOpacity>

        {/* Check-in History Section */}
        <View style={styles.historyCard}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Check-in History</Text>
            <View style={styles.tabContainer}>
              <TouchableOpacity
                style={[
                  styles.tab,
                  selectedTab === 'Monthly' && styles.activeTab,
                ]}
                onPress={() => setSelectedTab('Monthly')}
              >
                <Text
                  style={[
                    styles.tabText,
                    selectedTab === 'Monthly' && styles.activeTabText,
                  ]}
                >
                  Monthly
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.tab,
                  selectedTab === 'Yearly' && styles.activeTab,
                ]}
                onPress={() => setSelectedTab('Yearly')}
              >
                <Text
                  style={[
                    styles.tabText,
                    selectedTab === 'Yearly' && styles.activeTabText,
                  ]}
                >
                  Yearly
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {renderCalendar()}
        </View>

        {/* Apple Wallet Section */}
        <TouchableOpacity style={styles.walletCard}>
          <View style={styles.walletIcon}>
            <View style={styles.walletIconInner} />
          </View>
          <Text style={styles.walletText}>Add to Apple Wallet</Text>
        </TouchableOpacity>
      </ScrollView>
      {/*  */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B42',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  menuButton: {
    padding: 10,
  },
  menuLine: {
    width: 25,
    height: 3,
    backgroundColor: '#000',
    marginBottom: 5,
    borderRadius: 2,
  },
  basketballIcon: {
    alignItems: 'center',
  },
  basketballHoop: {
    width: 40,
    height: 25,
    borderWidth: 3,
    borderColor: '#000',
    borderRadius: 8,
    backgroundColor: '#D2691E',
  },
  basketballNet: {
    width: 30,
    height: 15,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#000',
    marginTop: -2,
  },
  notificationButton: {
    position: 'relative',
    padding: 10,
  },
  bellIcon: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 10,
    backgroundColor: 'transparent',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 30,
  },
  barcodeCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 30,
    marginBottom: 20,
    alignItems: 'center',
  },
  barcodeContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    marginBottom: 20,
  },
  barcodeRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: '100%',
  },
  bar: {
    backgroundColor: '#000',
    height: '100%',
  },
  gap: {
    height: '100%',
  },
  barcodeNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 2,
  },
  historyCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    padding: 3,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 18,
  },
  activeTab: {
    backgroundColor: '#FF6B42',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: '#FFF',
    fontWeight: '600',
  },
  calendarContainer: {
    paddingHorizontal: 10,
  },
  weekHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  dayHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    width: 40,
    textAlign: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  dayContainer: {
    width: 40,
    alignItems: 'center',
  },
  dayCircle: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedDay: {
    backgroundColor: '#FF6B42',
  },
  dayText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  otherMonthText: {
    color: '#CCC',
  },
  checkedDayText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  walletCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletIcon: {
    width: 30,
    height: 25,
    backgroundColor: '#000',
    borderRadius: 5,
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletIconInner: {
    width: 20,
    height: 15,
    backgroundColor: '#4CAF50',
    borderRadius: 3,
  },
  walletText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  statsCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  statsTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  statsNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FF6B42',
    marginBottom: 15,
  },
  checkInButton: {
    backgroundColor: '#FF6B42',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  checkInButtonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 14,
  },
  barcodePlaceholder: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    marginBottom: 20,
  },
  barcodePlaceholderText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 15,
    paddingBottom: 30,
  },
  navItem: {
    padding: 10,
  },
  homeIcon: {
    width: 24,
    height: 24,
    backgroundColor: '#666',
    borderRadius: 3,
  },
  barcodeNavIcon: {
    width: 24,
    height: 18,
    backgroundColor: '#666',
    borderRadius: 2,
  },
  searchIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#666',
  },
  profileIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#666',
  },
})

export default User
