
import { Pressable, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

type FilterChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  label,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && styles.selected,
      ]}
    >
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  selected: {
    backgroundColor: COLORS.maroon,
    borderColor: COLORS.maroonLight,
  },
  text: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: "600",
  },
  selectedText: {
    color: COLORS.white,
  },
});
