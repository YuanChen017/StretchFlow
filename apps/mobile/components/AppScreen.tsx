import { ScrollView, StyleSheet, ViewStyle } from "react-native";
import { colors, spacing } from "../constants/themes";

type Props = {
  children: React.ReactNode;
  contentContainerStyle?: ViewStyle;
};

export default function AppScreen({ children, contentContainerStyle }: Props) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.main,
  },
  contentContainer: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
});
