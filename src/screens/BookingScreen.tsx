
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../types/navigation";
import type { StudySpace } from "../types/studySpace";
import type { Booking } from "../types/booking";
import { COLORS } from "../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Booking"> & {
  spaces: StudySpace[];
  bookings: Booking[];
  onAddBooking: (booking: Booking) => boolean;
};

function getLocalDate() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isValidDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const parsedDate = new Date(year, month - 1, day);

  return (
    parsedDate.getFullYear() === year &&
    parsedDate.getMonth() === month - 1 &&
    parsedDate.getDate() === day
  );
}

export function BookingScreen({
  route,
  navigation,
  spaces,
  bookings,
  onAddBooking,
}: Props) {
  const space = spaces.find(
    (item) => item.id === route.params.spaceId
  );

  const [date, setDate] = useState(getLocalDate());
  const [selectedSlot, setSelectedSlot] = useState("");
  const [groupSize, setGroupSize] = useState(1);
  const [purpose, setPurpose] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  if (!space) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Space not found.</Text>
      </View>
    );
  }

  const isSlotBooked = (slot: string) => {
    return (
      space.bookedSlots.includes(slot) ||
      bookings.some(
        (booking) =>
          booking.spaceId === space.id &&
          booking.date === date &&
          booking.slot === slot
      )
    );
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    const cleanDate = date.trim();

    if (!cleanDate) {
      newErrors.date = "Please enter a booking date.";
    } else if (!isValidDate(cleanDate)) {
      newErrors.date = "Please enter a valid date (YYYY-MM-DD).";
    } else if (cleanDate < getLocalDate()) {
      newErrors.date = "Booking date cannot be in the past.";
    }

    if (!selectedSlot) {
      newErrors.slot = "Please select a time slot.";
    } else if (isSlotBooked(selectedSlot)) {
      newErrors.slot = "This time slot is already booked.";
    }

    if (groupSize < 1 || groupSize > space.seats) {
      newErrors.groupSize =
        `Group size must be between 1 and ${space.seats}.`;
    }

    if (purpose.trim().length < 10) {
      newErrors.purpose =
        "Purpose must be at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleBooking = () => {
    if (submitting || !validate()) {
      return;
    }

    setSubmitting(true);

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      spaceId: space.id,
      date: date.trim(),
      slot: selectedSlot,
      groupSize,
      purpose: purpose.trim(),
      status: "Confirmed",
    };

    const success = onAddBooking(newBooking);

    setSubmitting(false);

    if (!success) {
      setErrors((current) => ({
        ...current,
        slot: "This slot has already been booked. Choose another.",
      }));
      return;
    }

    Alert.alert(
      "Booking Confirmed!",
      `Your booking for ${space.name} has been confirmed.`,
      [
        {
          text: "OK",
          onPress: () => navigation.popToTop(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.spaceCard}>
          <Ionicons
            name="business-outline"
            size={28}
            color={COLORS.maroonLight}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.spaceName}>{space.name}</Text>
            <Text style={styles.spaceLocation}>
              {space.building} • {space.floor}
            </Text>
          </View>
        </View>

        <Text style={styles.label}>Booking Date</Text>

        <TextInput
          style={[
            styles.input,
            !!errors.date && styles.inputError,
          ]}
          value={date}
          onChangeText={(value) => {
            setDate(value);
            setSelectedSlot("");
            setErrors((current) => ({
              ...current,
              date: "",
              slot: "",
            }));
          }}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={COLORS.textMuted}
          keyboardType="numbers-and-punctuation"
          maxLength={10}
        />

        <Text style={styles.helper}>
          Enter date in YYYY-MM-DD format.
        </Text>

        {!!errors.date && (
          <Text style={styles.error}>{errors.date}</Text>
        )}

        <Text style={styles.label}>Select Time Slot</Text>

        <View style={styles.slotContainer}>
          {space.slots.map((slot) => {
            const booked = isSlotBooked(slot);
            const selected = selectedSlot === slot;

            return (
              <Pressable
                key={slot}
                disabled={booked}
                onPress={() => {
                  setSelectedSlot(slot);
                  setErrors((current) => ({
                    ...current,
                    slot: "",
                  }));
                }}
                style={[
                  styles.slot,
                  selected && styles.selectedSlot,
                  booked && styles.disabledSlot,
                ]}
              >
                <Text
                  style={[
                    styles.slotText,
                    selected && styles.selectedSlotText,
                    booked && styles.disabledSlotText,
                  ]}
                >
                  {slot}
                </Text>

                {booked && (
                  <Text style={styles.bookedText}>Booked</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {!!errors.slot && (
          <Text style={styles.error}>{errors.slot}</Text>
        )}

        <Text style={styles.label}>Group Size</Text>

        <View style={styles.stepper}>
          <Pressable
            style={styles.stepButton}
            disabled={groupSize <= 1}
            onPress={() =>
              setGroupSize((value) => Math.max(1, value - 1))
            }
          >
            <Ionicons
              name="remove"
              size={22}
              color={COLORS.white}
            />
          </Pressable>

          <Text style={styles.groupNumber}>{groupSize}</Text>

          <Pressable
            style={styles.stepButton}
            disabled={groupSize >= space.seats}
            onPress={() =>
              setGroupSize((value) =>
                Math.min(space.seats, value + 1)
              )
            }
          >
            <Ionicons
              name="add"
              size={22}
              color={COLORS.white}
            />
          </Pressable>
        </View>

        <Text style={styles.helper}>
          Maximum capacity: {space.seats} people
        </Text>

        {!!errors.groupSize && (
          <Text style={styles.error}>{errors.groupSize}</Text>
        )}

        <Text style={styles.label}>Purpose of Booking</Text>

        <TextInput
          style={[styles.input, styles.textArea]}
          value={purpose}
          onChangeText={(value) => {
            setPurpose(value);
            setErrors((current) => ({
              ...current,
              purpose: "",
            }));
          }}
          placeholder="Why are you booking this space?"
          placeholderTextColor={COLORS.textMuted}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Text style={styles.helper}>
          At least 10 characters required.
        </Text>

        {!!errors.purpose && (
          <Text style={styles.error}>{errors.purpose}</Text>
        )}

        <Pressable
          style={[
            styles.confirmButton,
            submitting && { opacity: 0.6 },
          ]}
          onPress={handleBooking}
          disabled={submitting}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={20}
            color={COLORS.white}
          />

          <Text style={styles.confirmText}>
            {submitting ? "Processing..." : "Confirm Booking"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 18,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "700",
  },
  spaceCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 24,
  },
  spaceName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
  },
  spaceLocation: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 5,
  },
  label: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 18,
  },
  input: {
    backgroundColor: COLORS.input,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 11,
    padding: 14,
    color: COLORS.text,
    fontSize: 14,
  },
  inputError: {
    borderColor: COLORS.danger,
  },
  textArea: {
    minHeight: 105,
  },
  slotContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  slot: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    minWidth: "30%",
    alignItems: "center",
  },
  selectedSlot: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navyLight,
  },
  disabledSlot: {
    opacity: 0.45,
  },
  slotText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "600",
  },
  selectedSlotText: {
    color: COLORS.white,
  },
  disabledSlotText: {
    textDecorationLine: "line-through",
  },
  bookedText: {
    color: COLORS.danger,
    fontSize: 10,
    marginTop: 4,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 5,
    gap: 22,
  },
  stepButton: {
    backgroundColor: COLORS.maroon,
    width: 38,
    height: 38,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  groupNumber: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
  },
  helper: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 7,
  },
  error: {
    color: COLORS.danger,
    fontSize: 12,
    marginTop: 7,
  },
  confirmButton: {
    backgroundColor: COLORS.maroon,
    borderRadius: 12,
    padding: 16,
    marginTop: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
  },
  confirmText: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 15,
  },
});
