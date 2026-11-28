
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

type OccupancyBarProps = {
  occupied: number;
  seats: number;
};

export default function OccupancyBar({
  occupied,
  seats,
}: OccupancyBarProps) {
  const percentage =
    seats > 0
      ? Math.round((occupied / seats) * 100)
      : 0;

  const barColor =
    percentage < 50
      ? COLORS.success
      : percentage <= 80
      ? COLORS.warning
      : COLORS.danger;

  const label =
    percentage < 50
      ? "Quiet"
      : percentage <= 80
      ? "Busy"
      : "Almost full";

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>
          {occupied}/{seats} seats occupied
        </Text>
        <Text style={[styles.percentage, { color: barColor }]}>
          {percentage}% · {label}
        </Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: barColor,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 7,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 11,
  },
  percentage: {
    fontSize: 11,
    fontWeight: "700",
  },
  track: {
    height: 8,
    backgroundColor: COLORS.cardBorder,
    borderRadius: 20,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 20,
  },
});
