import { useAuth } from '@clerk/clerk-expo';
import { Redirect, Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { tabNavigations } from '@/data';
import { COLORS } from '@/constants/colors';
import { tabsStyles } from '@/assets/styles/tabs.styles';

const TabsLayout = () => {
  const { isSignedIn } = useAuth();

  if (!isSignedIn) {
    return <Redirect href={'/(auth)/sign-in'} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: tabsStyles.tabsStyle,
      }}
    >
      {tabNavigations.map((item, i) => (
        <Tabs.Screen
          key={i}
          name={item.name}
          options={{
            tabBarLabel: item.title, 
            tabBarLabelStyle: tabsStyles.tabsScreen,
            tabBarIcon: ({ size, color }) => (
              <Ionicons name={item.icon} size={size} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
};

export default TabsLayout;
