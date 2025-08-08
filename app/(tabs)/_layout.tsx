import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, Image } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute', // Transparent background on iOS
          },
          default: {},
        }),
      }}
    >
      {/* Astro Image Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Astro Image',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('@/assets/images/telescope.png')}
              style={{
                width: 28,
                height: 28,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* Mars Weather Tab */}
      <Tabs.Screen
        name="Mars"
        options={{
          title: 'Mars Weather',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('@/assets/images/mars.png')}
              style={{
                width: 28,
                height: 28,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="SpaceBot"
        options={{
          title: 'Nova',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('@/assets/images/app.png')}
              style={{
                width: 28,
                height: 28,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* Events Tab */}
      <Tabs.Screen
        name="Events"
        options={{
          title: 'Events',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('@/assets/images/event.png')}
              style={{
                width: 28,
                height: 28,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
      {/* Events Tab */}
      <Tabs.Screen
        name="Planets"
        options={{
          title: 'Planets',
          tabBarIcon: ({ focused }) => (
            <Image
              source={require('@/assets/images/planets.png')}
              style={{
                width: 28,
                height: 28,
                opacity: focused ? 1 : 0.6,
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}
