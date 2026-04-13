import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius, spacing, typography } from "../constants/themes";

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export default function OptionChip({
  label,
  selected = false,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.base, selected ? styles.selected : styles.unselected]}
    >
      <Text
        style={[
          styles.text,
          selected ? styles.selectedText : styles.unselectedText,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  selected: {
    backgroundColor: colors.primary[500],
    borderColor: colors.primary[500],
  },
  unselected: {
    backgroundColor: colors.background.surface,
    borderColor: colors.border.soft,
  },
  text: {
    fontSize: typography.body,
    fontWeight: "500",
  },
  selectedText: {
    color: colors.text.primary,
  },
  unselectedText: {
    color: colors.text.secondary,
  },
});
