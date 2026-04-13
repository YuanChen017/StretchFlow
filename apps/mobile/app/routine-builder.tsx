import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import AppButton from "../components/AppButton";
import AppCard from "../components/AppCard";
import AppScreen from "../components/AppScreen";
import OptionChip from "../components/OptionChip";
import { colors, spacing, typography } from "../constants/themes";

const SPORTS = ["Running", "Strength Training", "Basketball"];
const PHASES = ["Pre-workout", "Post-workout"];
const DURATIONS = ["3 min", "5 min", "8 min", "10 min"];
const BODY_PARTS = ["Full Body", "Lower Body", "Hips", "Shoulders"];

export default function RoutineBuilderScreen() {
  const [sport, setSport] = useState("Running");
  const [phase, setPhase] = useState("Pre-workout");
  const [duration, setDuration] = useState("5 min");
  const [bodyPart, setBodyPart] = useState("Lower Body");

  const buttonTitle = useMemo(() => {
    return `Generate ${sport} Routine`;
  }, [sport]);

  const handleGenerate = () => {
    router.push({
      pathname: "/routine-detail",
      params: {
        sport,
        phase,
        duration,
        bodyPart,
      },
    });
  };

  return (
    <AppScreen>
      <Text style={styles.pageTitle}>Build Your Routine</Text>
      <Text style={styles.pageSubtitle}>
        Choose your workout type, phase, duration, and focus area.
      </Text>

      <AppCard>
        <Text style={styles.sectionTitle}>Sport</Text>
        <View style={styles.rowWrap}>
          {SPORTS.map((item) => (
            <OptionChip
              key={item}
              label={item}
              selected={sport === item}
              onPress={() => setSport(item)}
            />
          ))}
        </View>
      </AppCard>

      <AppCard>
        <Text style={styles.sectionTitle}>Phase</Text>
        <View style={styles.rowWrap}>
          {PHASES.map((item) => (
            <OptionChip
              key={item}
              label={item}
              selected={phase === item}
              onPress={() => setPhase(item)}
            />
          ))}
        </View>
      </AppCard>

      <AppCard>
        <Text style={styles.sectionTitle}>Duration</Text>
        <View style={styles.rowWrap}>
          {DURATIONS.map((item) => (
            <OptionChip
              key={item}
              label={item}
              selected={duration === item}
              onPress={() => setDuration(item)}
            />
          ))}
        </View>
      </AppCard>

      <AppCard>
        <Text style={styles.sectionTitle}>Focus Area</Text>
        <View style={styles.rowWrap}>
          {BODY_PARTS.map((item) => (
            <OptionChip
              key={item}
              label={item}
              selected={bodyPart === item}
              onPress={() => setBodyPart(item)}
            />
          ))}
        </View>
      </AppCard>

      <View style={styles.footer}>
        <AppButton title={buttonTitle} onPress={handleGenerate} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  pageTitle: {
    fontSize: typography.display,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  pageSubtitle: {
    fontSize: typography.body,
    color: colors.text.secondary,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.body,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  footer: {
    marginTop: spacing.md,
  },
});
