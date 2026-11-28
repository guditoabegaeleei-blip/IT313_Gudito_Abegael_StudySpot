
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import type { Booking } from "../types/booking";
import type { StudySpace } from "../types/studySpace";

import { COLORS } from "../theme/colors";

type Props = {
  bookings: Booking[];
  spaces: StudySpace[];
  onCancelBooking: (bookingId: string) => void;
};

export function BookingsScreen({
  bookings,
  spaces,
  onCancelBooking,
}: Props) {
  const confirmCancel = (booking: Booking) => {
    Alert.alert(
      "Cancel Booking",
      "Are you sure you want to cancel this booking?",
      [
        {
          text: "Keep Booking",
          style: "cancel",
        },
        {
          text: "Cancel Booking",
          style: "destructive",
          onPress: () => onCancelBooking(booking.id),
        },
      ]
    );
  };

  const renderBooking = ({ item }: { item: Booking }) => {
    const space = spaces.find(
      (currentSpace) => currentSpace.id === item.spaceId
    );

    return (
      <View style={styles.bookingCard}>
        <Pressable
          onLongPress={() => confirmCancel(item)}
          delayLongPress={500}
          style={styles.cardContent}
        >
          <View style={styles.cardHeader}>
            <View style={styles.iconBox}>
              <Ionicons
                name="business-outline"
                size={23}
                color={COLORS.maroonLight}
              />
            </View>

            <View style={styles.titleContainer}>
              <Text style={styles.spaceName}>
                {space?.name ?? "Unknown Study Space"}
              </Text>

              <Text style={styles.location}>
                {space
                  ? `${space.building} • ${space.floor}`
                  : "Space details unavailable"}
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Confirmed</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Ionicons
              name="calendar-outline"
              size={17}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>{item.date}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons
              name="time-outline"
              size={17}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>{item.slot}</Text>
          </View>

          <View style={styles.detailRow}>
            <Ionicons
              name="people-outline"
              size={17}
              color={COLORS.textSecondary}
            />
            <Text style={styles.detailText}>
              {item.groupSize}{" "}
              {item.groupSize === 1 ? "person" : "people"}
            </Text>
          </View>

          <View style={styles.purposeBox}>
            <Text style={styles.purposeLabel}>Purpose</Text>
            <Text style={styles.purposeText}>
              {item.purpose}
            </Text>
          </View>

          <Text style={styles.longPressHint}>
            Long-press this booking to cancel it.
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.cancelButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => confirmCancel(item)}
        >
          <Ionicons
            name="close-circle-outline"
            size={18}
            color={COLORS.white}
          />
          <Text style={styles.cancelButtonText}>
            Cancel Booking
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>
          Manage your study space reservations.
        </Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={renderBooking}
        contentContainerStyle={[
          styles.listContent,
          bookings.length === 0 && styles.emptyList,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="calendar-outline"
              size={65}
              color={COLORS.textMuted}
            />

            <Text style={styles.emptyTitle}>
              No Bookings Yet
            </Text>

            <Text style={styles.emptyText}>
              Your confirmed study space bookings will appear here.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heading: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 12,
  },
  title: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: "800",
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 5,
  },
  listContent: {
    padding: 16,
    paddingBottom: 30,
  },
  emptyList: {
    flexGrow: 1,
  },
  bookingCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 16,
    marginBottom: 15,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBox: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: COLORS.backgroundSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  titleContainer: {
    flex: 1,
  },
  spaceName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },
  location: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: "rgba(57,168,121,0.15)",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: COLORS.success,
    fontSize: 10,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.cardBorder,
    marginVertical: 15,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 10,
  },
  detailText: {
    color: COLORS.text,
    fontSize: 13,
  },
  purposeBox: {
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: 10,
    padding: 12,
    marginTop: 5,
  },
  purposeLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 5,
  },
  purposeText: {
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  cancelButton: {
    backgroundColor: COLORS.maroon,
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  cancelButtonText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 13,
  },
  longPressHint: {
    color: COLORS.textMuted,
    textAlign: "center",
    fontSize: 10,
    marginTop: 9,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
  },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 7,
  },
});
