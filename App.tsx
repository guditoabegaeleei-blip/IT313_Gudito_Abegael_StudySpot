
import React, { useRef, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { RootNavigator } from "./src/navigation/RootNavigator";
import type { StudentUser } from "./src/navigation/RootNavigator";

import { initialSpaces } from "./src/data/spaces";
import type { Booking } from "./src/types/booking";

export default function App() {
  const [user, setUser] = useState<StudentUser | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [remindersEnabled, setRemindersEnabled] = useState(true);

  const bookingsRef = useRef<Booking[]>([]);

  const handleLogin = (name: string, section: string) => {
    setUser({ name, section });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const toggleFavorite = (spaceId: string) => {
    setFavorites((current) =>
      current.includes(spaceId)
        ? current.filter((id) => id !== spaceId)
        : [...current, spaceId]
    );
  };

  const addBooking = (booking: Booking): boolean => {
    const alreadyBooked = bookingsRef.current.some(
      (item) =>
        item.spaceId === booking.spaceId &&
        item.date === booking.date &&
        item.slot === booking.slot
    );

    if (alreadyBooked) {
      return false;
    }

    const updatedBookings = [
      ...bookingsRef.current,
      booking,
    ];

    bookingsRef.current = updatedBookings;
    setBookings(updatedBookings);

    return true;
  };

  const cancelBooking = (bookingId: string) => {
    const updatedBookings = bookingsRef.current.filter(
      (booking) => booking.id !== bookingId
    );

    bookingsRef.current = updatedBookings;
    setBookings(updatedBookings);
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />

      <RootNavigator
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        favorites={favorites}
        bookings={bookings}
        remindersEnabled={remindersEnabled}
        onToggleFavorite={toggleFavorite}
        onAddBooking={addBooking}
        onCancelBooking={cancelBooking}
        onToggleReminders={setRemindersEnabled}
        spaces={initialSpaces}
      />
    </SafeAreaProvider>
  );
}
