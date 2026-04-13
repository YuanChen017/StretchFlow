import { View, StyleSheet } from "react-native";
import { colors, radius, spacing } from "../constants/themes";

type Props = {
  children: React.ReactNode;
};

export default function AppCard({ children }: Props) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.surface,
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border.soft,
    marginBottom: spacing.lg,
  },
});
