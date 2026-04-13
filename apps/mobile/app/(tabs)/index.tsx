import { Text, StyleSheet, View } from "react-native";
import { router } from "expo-router";

import AppButton from "../../components/AppButton";
import AppScreen from "../../components/AppScreen";
import { colors, typography, spacing } from "../../constants/themes";

export default function HomeScreen() {
  return (
    <AppScreen contentContainerStyle={styles.screenContent}>
      <View style={styles.hero}>
        <Text style={styles.title}>StretchFlow</Text>

        <Text style={styles.subtitle}>
          Pre-workout warm-up.{"\n"}
          Post-workout recovery.
        </Text>
      </View>

      <AppButton
        title="Start"
        onPress={() => router.push("/routine-builder")}
      />

      <View style={{ height: spacing.md }} />

      <AppButton
        title="View Sample Routine"
        variant="secondary"
        onPress={() =>
          router.push({
            pathname: "/routine-detail",
            params: {
              sport: "Running",
              phase: "Pre-workout",
              duration: "5 min",
              bodyPart: "Lower Body",
            },
          })
        }
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screenContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  hero: {
    marginBottom: spacing.xxl,
  },
  title: {
    fontSize: typography.display,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: typography.body,
    color: colors.text.secondary,
    lineHeight: 24,
  },
});
