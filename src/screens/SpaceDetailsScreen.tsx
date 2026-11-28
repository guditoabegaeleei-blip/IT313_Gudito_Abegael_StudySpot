
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../types/navigation";
import type { StudySpace } from "../types/studySpace";
import type { Booking } from "../types/booking";

import { COLORS } from "../theme/colors";
import OccupancyBar from "../components/OccupancyBar";

type Props = NativeStackScreenProps<
  RootStackParamList,
  "SpaceDetails"
> & {
  spaces: StudySpace[];
  favorites: string[];
  bookings: Booking[];
  onToggleFavorite: (spaceId: string) => void;
};

function getTodayLocalDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function SpaceDetailsScreen({
  route,
  navigation,
  spaces,
  favorites,
  bookings,
  onToggleFavorite,
}: Props) {
  const space = spaces.find(
    (item) => item.id === route.params.spaceId
  );

  const isFavorite = favorites.includes(route.params.spaceId);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() => onToggleFavorite(route.params.spaceId)}
          hitSlop={10}
          style={styles.headerFavorite}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={25}
            color={isFavorite ? COLORS.maroonLight : COLORS.white}
          />
        </Pressable>
      ),
    });
  }, [
    navigation,
    isFavorite,
    onToggleFavorite,
    route.params.spaceId,
  ]);

  if (!space) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="alert-circle-outline"
          size={48}
          color={COLORS.maroonLight}
        />
        <Text style={styles.notFound}>Space not found</Text>
        <Text style={styles.notFoundDescription}>
          The study space you are looking for is unavailable.
        </Text>
      </View>
    );
  }

  const occupancy =
    space.seats > 0
      ? Math.round((space.occupied / space.seats) * 100)
      : 0;

  const todayString = getTodayLocalDate();

  const availableSlots = space.slots.filter((slot) => {
    const alreadyBooked = space.bookedSlots.includes(slot);

    const userBooked = bookings.some(
      (booking) =>
        booking.spaceId === space.id &&
        booking.date === todayString &&
        booking.slot === slot
    );

    return !alreadyBooked && !userBooked;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Space Image Placeholder */}
      <View style={styles.imagePlaceholder}>
        <Ionicons
          name="business-outline"
          size={65}
          color={COLORS.textSecondary}
        />
        <Text style={styles.imageText}>StudySpot Space</Text>
      </View>

      {/* Space Name and Location */}
      <Text style={styles.name}>{space.name}</Text>

      <View style={styles.locationRow}>
        <Ionicons
          name="location-outline"
          size={17}
          color={COLORS.maroonLight}
        />
        <Text style={styles.location}>
          {space.building} • {space.floor}
        </Text>
      </View>

      {/* Space Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Space Information</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Ionicons
              name="people-outline"
              size={23}
              color={COLORS.maroonLight}
            />
            <Text style={styles.infoValue}>{space.seats}</Text>
            <Text style={styles.infoLabel}>Total Seats</Text>
          </View>

          <View style={styles.infoCard}>
            <Ionicons
              name="person-outline"
              size={23}
              color={COLORS.maroonLight}
            />
            <Text style={styles.infoValue}>{space.occupied}</Text>
            <Text style={styles.infoLabel}>Occupied</Text>
          </View>

          <View style={styles.infoCard}>
            <Ionicons
              name="checkmark-circle-outline"
              size={23}
              color={COLORS.success}
            />
            <Text style={styles.infoValue}>
              {Math.max(0, space.seats - space.occupied)}
            </Text>
            <Text style={styles.infoLabel}>Available</Text>
          </View>
        </View>
      </View>

      {/* Live Occupancy */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Live Occupancy</Text>

        <OccupancyBar
          occupied={space.occupied}
          seats={space.seats}
        />

        <Text style={styles.occupancyText}>
          {occupancy}% occupied
        </Text>
      </View>

      {/* Amenities */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Amenities</Text>

        <View style={styles.chipContainer}>
          {space.amenities.map((amenity) => (
            <View key={amenity} style={styles.chip}>
              <Ionicons
                name="checkmark-circle"
                size={15}
                color={COLORS.success}
              />
              <Text style={styles.chipText}>{amenity}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This Space</Text>

        <Text style={styles.description}>
          {space.description}
        </Text>
      </View>

      {/* Available Time Slots */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Available Time Slots Today
        </Text>

        {availableSlots.length > 0 ? (
          <View style={styles.slotContainer}>
            {availableSlots.map((slot) => (
              <View key={slot} style={styles.slotChip}>
                <Ionicons
                  name="time-outline"
                  size={15}
                  color={COLORS.success}
                />
                <Text style={styles.slotText}>{slot}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.noSlots}>
            No available slots for today.
          </Text>
        )}
      </View>

      {/* Booking Button */}
      <Pressable
        style={({ pressed }) => [
          styles.bookButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() =>
          navigation.navigate("Booking", {
            spaceId: space.id,
          })
        }
      >
        <Ionicons
          name="calendar-outline"
          size={19}
          color={COLORS.white}
        />
        <Text style={styles.bookButtonText}>
          Book This Space
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  center: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  notFound: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "700",
    marginTop: 12,
  },
  notFoundDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: 7,
  },
  headerFavorite: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  imagePlaceholder: {
    height: 175,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  imageText: {
    color: COLORS.textSecondary,
    marginTop: 8,
    fontSize: 13,
  },
  name: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  location: {
    color: COLORS.textSecondary,
    marginLeft: 5,
    fontSize: 14,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    gap: 9,
  },
  infoCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 13,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  infoValue: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 7,
  },
  infoLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginTop: 3,
  },
  occupancyText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 7,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 20,
    gap: 6,
  },
  chipText: {
    color: COLORS.text,
    fontSize: 12,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
  },
  slotContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  slotChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 10,
    padding: 11,
    gap: 6,
  },
  slotText: {
    color: COLORS.text,
    fontSize: 12,
  },
  noSlots: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  bookButton: {
    backgroundColor: COLORS.maroon,
    borderRadius: 13,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    marginTop: 28,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  bookButtonText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 15,
  },
});
