
import React from "react";
import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { TabParamList } from "../types/navigation";
import type { RootNavigatorProps } from "./RootNavigator";

import { ExploreScreen } from "../screens/ExploreScreen";
import { BookingsScreen } from "../screens/BookingsScreen";
import { ProfileScreen } from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator<TabParamList>();

export function TabNavigator(props: RootNavigatorProps) {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarStyle: [
          styles.tabBar,
          {
            height: 62 + insets.bottom,
            paddingBottom: Math.max(insets.bottom, 6),
          },
        ],

        tabBarActiveTintColor: "#1A1751",
        tabBarInactiveTintColor: "#817984",
        tabBarLabelStyle: styles.tabLabel,

        tabBarHideOnKeyboard: true,

        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "search";

          if (route.name === "Explore") {
            iconName = focused ? "compass" : "compass-outline";
          } else if (route.name === "Bookings") {
            iconName = focused ? "calendar" : "calendar-outline";
          } else {
            iconName = focused ? "person" : "person-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Explore">
        {() => (
          <ExploreScreen
            spaces={props.spaces}
            favorites={props.favorites}
            bookings={props.bookings}
            onToggleFavorite={props.onToggleFavorite}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Bookings"
        options={{
          tabBarBadge:
            props.bookings.length > 0
              ? props.bookings.length
              : undefined,
          tabBarBadgeStyle: {
            backgroundColor: "#641F35",
            color: "#FFFFFF",
            fontSize: 10,
          },
        }}
      >
        {() => (
          <BookingsScreen
            bookings={props.bookings}
            spaces={props.spaces}
            onCancelBooking={props.onCancelBooking}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Profile">
        {() => (
          <ProfileScreen
            user={props.user!}
            bookings={props.bookings}
            favorites={props.favorites}
            remindersEnabled={props.remindersEnabled}
            onToggleReminders={props.onToggleReminders}
            onLogout={props.onLogout}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#191820",
    borderTopColor: "#39323D",
    paddingTop: 6,
  },

  tabLabel: {
    fontSize: 10,
    fontWeight: "600",
  },
});
