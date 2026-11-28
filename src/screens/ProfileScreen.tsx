
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Pressable,
} from "react-native";

import { COLORS } from "../theme/colors";
import type { Booking } from "../types/booking";

type ProfileScreenProps = {
  user: {
    name: string;
    section: string;
  };
  bookings: Booking[];
  favorites: string[];
  remindersEnabled: boolean;
  onToggleReminders: (enabled: boolean) => void;
  onLogout: () => void;
};

export function ProfileScreen({
  user,
  bookings,
  favorites,
  remindersEnabled,
  onToggleReminders,
  onLogout,
}: ProfileScreenProps) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Profile</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initials || "U"}
          </Text>
        </View>

        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.section}>{user.section}</Text>
        <Text style={styles.role}>StudySpot Student</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{bookings.length}</Text>
          <Text style={styles.statLabel}>Bookings</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{favorites.length}</Text>
          <Text style={styles.statLabel}>Favorites</Text>
        </View>
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.cardTitle}>Settings</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingTextContainer}>
            <Text style={styles.settingTitle}>
              Booking Reminders
            </Text>
            <Text style={styles.settingDescription}>
              Receive reminders about your study bookings.
            </Text>
          </View>

          <Switch
            value={remindersEnabled}
            onValueChange={onToggleReminders}
            trackColor={{
              false: COLORS.disabled,
              true: COLORS.navyLight,
            }}
            thumbColor={COLORS.white}
          />
        </View>
      </View>

      <Pressable
        style={styles.logoutButton}
        onPress={onLogout}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  heading: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 22,
  },
  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    alignItems: "center",
    padding: 24,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.navy,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: "bold",
  },
  name: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: "bold",
  },
  section: {
    color: COLORS.textSecondary,
    fontSize: 15,
    marginTop: 5,
  },
  role: {
    color: COLORS.maroonMuted,
    fontSize: 13,
    fontWeight: "600",
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    alignItems: "center",
    padding: 18,
  },
  statNumber: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: "bold",
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 5,
  },
  settingsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 18,
    marginTop: 20,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "600",
  },
  settingDescription: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },
  logoutButton: {
    backgroundColor: COLORS.maroon,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 24,
  },
  logoutText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
