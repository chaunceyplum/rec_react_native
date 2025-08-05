import { Tabs } from 'expo-router'
import React from 'react'
import { Platform } from 'react-native'

import { HapticTab } from '@/components/HapticTab'
import { IconSymbol } from '@/components/ui/IconSymbol'
import TabBarBackground from '@/components/ui/TabBarBackground'
import { Colors } from '@/constants/Colors'
import { useColorScheme } from '@/hooks/useColorScheme'
import { Provider } from 'react-redux'
import { store } from '../../redux/store' // or wherever your store is defined
import RootLayout from '../_layout'
import { Dispatch } from '@reduxjs/toolkit'
import { selectUser } from '@/redux/slices/userSlice'
import { useDispatch, useSelector } from 'react-redux'

export default function TabLayout() {
  const colorScheme = useColorScheme()

  return (
    <Provider store={store}>
      <Tabs
        <Tabs
          screenOptions={{
            tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
            headerShown: false,
            tabBarButton: HapticTab,
            tabBarBackground: TabBarBackground,
            tabBarStyle: Platform.select({
              ios: {
                // Use a transparent background on iOS to show the blur effect
                position: 'absolute',
              },
              default: {},
            }),
          }}
        >
          <Tabs.Screen
            name='index'
            options={{
              title: 'Home',
              tabBarIcon: ({ color }) => (
                <IconSymbol size={28} name='house.fill' color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name='explore'
            options={{
              title: 'Explore',
              tabBarIcon: ({ color }) => (
                <IconSymbol size={28} name='doc' color={color} />
              ),
            }}
          />

          <Tabs.Screen
            name='search'
            options={{
              title: 'Search',
              tabBarIcon: ({ color }) => (
                <IconSymbol size={28} name='magnifyingglass' color={color} />
              ),
            }}
          />
          <Tabs.Screen
            name='user'
            options={{
              title: 'User',
              tabBarIcon: ({ color }) => (
                <IconSymbol size={28} name='person' color={color} />
              ),
            }}
          />
        </Tabs>
    </Provider>
  )
}
