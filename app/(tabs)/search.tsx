import React, { useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
  StatusBar,
} from 'react-native'

const Search = () => {
  const [isEquipmentAvailable, setIsEquipmentAvailable] = useState(true)
  const [currentWeight, setCurrentWeight] = useState(135)

  const handleWeightChange = (increment: number) => {
    const newWeight = currentWeight + increment
    if (newWeight >= 45 && newWeight <= 405) {
      setCurrentWeight(newWeight)
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle='light-content'
        backgroundColor='transparent'
        translucent
      />

      {/* Background Image */}
      <ImageBackground
        source={{
          uri: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=1200&fit=crop',
        }}
        style={styles.backgroundImage}
        resizeMode='cover'
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton}>
            <View style={styles.menuIcon}>
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
              <View style={styles.menuLine} />
            </View>
          </TouchableOpacity>

          <Text style={styles.title}>360 View Gym</Text>

          <TouchableOpacity style={styles.headerButton}>
            <View style={styles.bellIcon}>
              <View style={styles.bellBody} />
              <View style={styles.bellHandle} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Main Content Area */}
        <View style={styles.mainContent}>
          {/* Gym Equipment Visual */}
          <View style={styles.gymEquipmentContainer}>
            {/* Squat Rack */}
            <View style={styles.squatRack}>
              <View style={styles.rackPost} />
              <View style={styles.rackPost} />
              <View style={styles.rackBar} />
            </View>

            {/* Weight Plates */}
            <View style={styles.weightPlateContainer}>
              <TouchableOpacity 
                style={styles.weightPlate}
                onPress={() => handleWeightChange(-45)}
              >
                <View style={styles.plateInner}>
                  <Text style={styles.plateText}>45</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.weightPlate}
                onPress={() => handleWeightChange(45)}
              >
                <View style={styles.plateInner}>
                  <Text style={styles.plateText}>45</Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Current Weight Display */}
            <View style={styles.weightDisplay}>
              <Text style={styles.weightText}>{currentWeight} lbs</Text>
            </View>

            {/* Direction Arrow */}
            <View style={styles.arrowContainer}>
              <View style={styles.arrow} />
              <View style={styles.arrowHead} />
            </View>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.cardContent}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop',
              }}
              style={styles.cardImage}
            />
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Calisthenics room 1</Text>
              <View style={styles.locationContainer}>
                <Text style={styles.locationIcon}>📍</Text>
                <Text style={styles.locationText}>Webster Hall</Text>
              </View>
              <View style={styles.ratingContainer}>
                <Text style={styles.starIcon}>⭐</Text>
                <Text style={styles.ratingText}>4.8</Text>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>

      {/* Bottom Navigation
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.homeIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.barcodeIcon}>
            <View style={styles.barcodeLine} />
            <View style={styles.barcodeLine} />
            <View style={styles.barcodeLine} />
            <View style={styles.barcodeLine} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
          <View style={styles.searchIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <View style={styles.profileIcon} />
        </TouchableOpacity>
      </View> */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    alignItems: 'center',
  },
  menuLine: {
    width: 18,
    height: 2,
    backgroundColor: '#FFF',
    marginBottom: 3,
    borderRadius: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFF',
    textAlign: 'center',
  },
  bellIcon: {
    position: 'relative',
    alignItems: 'center',
  },
  bellBody: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FFF',
    backgroundColor: 'transparent',
  },
  bellHandle: {
    width: 4,
    height: 4,
    backgroundColor: '#FFF',
    borderRadius: 2,
    marginTop: -2,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  gymEquipmentContainer: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 100,
  },
  squatRack: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  rackPost: {
    width: 8,
    height: 120,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 30,
    borderRadius: 4,
  },
  rackBar: {
    position: 'absolute',
    width: 80,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 3,
    top: 60,
  },
  weightPlateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
    marginTop: -40,
  },
  weightPlate: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  plateInner: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plateText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  arrowContainer: {
    position: 'absolute',
    bottom: -60,
    right: -40,
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrow: {
    width: 40,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  arrowHead: {
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 0,
    borderBottomWidth: 6,
    borderTopWidth: 6,
    borderLeftColor: 'rgba(255, 255, 255, 0.6)',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    borderTopColor: 'transparent',
  },
  infoCard: {
    position: 'absolute',
    bottom: 120,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  locationIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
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
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  navItem: {
    padding: 10,
    alignItems: 'center',
  },
  activeNavItem: {
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
  },
  homeIcon: {
    width: 24,
    height: 20,
    backgroundColor: '#666',
    borderRadius: 3,
  },
  barcodeIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 20,
  },
  barcodeLine: {
    width: 3,
    backgroundColor: '#666',
    marginHorizontal: 1,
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
  weightDisplay: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 20,
  },
  weightText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },
})

export default Search
