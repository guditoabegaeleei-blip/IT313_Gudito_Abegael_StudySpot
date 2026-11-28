
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import type { StudySpace } from "../types/studySpace";
import { COLORS } from "../theme/colors";
import OccupancyBar from "./OccupancyBar";

type SpaceCardProps = {
  space: StudySpace;
  favorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
};

export default function SpaceCard({
  space,
  favorite,
  onPress,
  onToggleFavorite,
}: SpaceCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={styles.titleArea}>
          <Text style={styles.name}>
            {space.name}
          </Text>

          <Text style={styles.location}>
            {space.floor} · {space.building}
          </Text>
        </View>

        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            onToggleFavorite();
          }}
          hitSlop={10}
        >
          <Text style={styles.heart}>
            {favorite ? "♥" : "♡"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.type}>
          {space.type}
        </Text>

        <Text style={styles.seats}>
          {space.seats} seats
        </Text>
      </View>

      <OccupancyBar
        occupied={space.occupied}
        seats={space.seats}
      />

      <Text style={styles.amenities}>
        {space.amenities.join("  ·  ")}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 13,
    ...({
      elevation: 3,
    }),
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  titleArea: {
    flex: 1,
    gap: 5,
  },
  name: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
  location: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  heart: {
    color: COLORS.maroonMuted,
    fontSize: 25,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  type: {
    color: COLORS.maroonMuted,
    fontWeight: "700",
    fontSize: 12,
  },
  seats: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  amenities: {
    color: COLORS.textMuted,
    fontSize: 10,
  },
});
