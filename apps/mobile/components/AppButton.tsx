import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../constants/themes";

type Props = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary";
};

export default function AppButton({
  title,
  onPress,
  variant = "primary",
}: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.base,
        variant === "primary" ? styles.primary : styles.secondary,
      ]}
    >
      <Text
        style={[
          styles.text,
          variant === "primary" ? styles.primaryText : styles.secondaryText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    width: "100%",
    paddingVertical: spacing.lg,
    borderRadius: radius.md,
    alignItems: "center",
  },
  primary: {
    backgroundColor: colors.primary[500],
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.primary[500],
  },
  text: {
    fontSize: typography.button,
    fontWeight: "600",
  },
  primaryText: {
    color: "#ffffff",
  },
  secondaryText: {
    color: colors.primary[500],
  },
});
