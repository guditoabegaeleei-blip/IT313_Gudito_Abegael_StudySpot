
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../types/navigation";
import type { StudySpace } from "../types/studySpace";
import type { Booking } from "../types/booking";

import { LoginScreen } from "../screens/LoginScreen";
import { TabNavigator } from "./TabNavigator";
import { SpaceDetailsScreen } from "../screens/SpaceDetailsScreen";
import { BookingScreen } from "../screens/BookingScreen";

export type StudentUser = {
  name: string;
  section: string;
};

export type RootNavigatorProps = {
  user: StudentUser | null;
  onLogin: (name: string, section: string) => void;
  onLogout: () => void;
  favorites: string[];
  bookings: Booking[];
  remindersEnabled: boolean;
  onToggleFavorite: (spaceId: string) => void;
  onAddBooking: (booking: Booking) => boolean;
  onCancelBooking: (bookingId: string) => void;
  onToggleReminders: (enabled: boolean) => void;
  spaces: StudySpace[];
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator(props: RootNavigatorProps) {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!props.user ? (
          <Stack.Screen name="Login">
            {() => (
              <LoginScreen onLogin={props.onLogin} />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Main">
              {() => <TabNavigator {...props} />}
            </Stack.Screen>

            <Stack.Screen
              name="SpaceDetails"
              options={{
                headerShown: true,
                title: "Space Details",
                headerStyle: {
                  backgroundColor: "#1A1751",
                },
                headerTintColor: "#FFFFFF",
              }}
            >
              {(screenProps) => (
                <SpaceDetailsScreen
                  {...screenProps}
                  spaces={props.spaces}
                  favorites={props.favorites}
                  bookings={props.bookings}
                  onToggleFavorite={props.onToggleFavorite}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Booking"
              options={{
                presentation: "modal",
                headerShown: true,
                title: "Book a Space",
                headerStyle: {
                  backgroundColor: "#1A1751",
                },
                headerTintColor: "#FFFFFF",
              }}
            >
              {(screenProps) => (
                <BookingScreen
                  {...screenProps}
                  spaces={props.spaces}
                  bookings={props.bookings}
                  onAddBooking={props.onAddBooking}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
