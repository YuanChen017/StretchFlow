import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import AppButton from "../components/AppButton";
import AppCard from "../components/AppCard";
import AppScreen from "../components/AppScreen";
import { colors, spacing, typography } from "../constants/themes";

function buildSampleExercises(sport: string, phase: string) {
  const isPre = phase === "Pre-workout";

  if (sport === "Running" && isPre) {
    return [
      "Leg Swings - 30s",
      "High Knees - 30s",
      "Walking Lunges - 40s",
      "Hip Circles - 30s",
      "Calf Raises - 30s",
    ];
  }

  if (sport === "Running" && !isPre) {
    return [
      "Standing Quad Stretch - 40s each side",
      "Hamstring Stretch - 40s each side",
      "Calf Stretch - 40s each side",
      "Figure Four Stretch - 40s each side",
      "Hip Flexor Stretch - 40s each side",
    ];
  }

  if (sport === "Strength Training" && isPre) {
    return [
      "Arm Circles - 30s",
      "Bodyweight Squats - 40s",
      "Walking Lunges - 40s",
      "Cat-Cow - 40s",
      "Inchworms - 40s",
    ];
  }

  if (sport === "Strength Training" && !isPre) {
    return [
      "Child’s Pose - 45s",
      "Shoulder Stretch - 40s each side",
      "Chest Opener - 40s",
      "Seated Forward Fold - 45s",
      "Figure Four Stretch - 40s each side",
    ];
  }

  if (sport === "Basketball" && isPre) {
    return [
      "High Knees - 30s",
      "Lateral Lunges - 40s",
      "Skater Steps - 40s",
      "Arm Circles - 30s",
      "Squat to Reach - 40s",
    ];
  }

  return [
    "Standing Quad Stretch - 40s each side",
    "Hamstring Stretch - 40s each side",
    "Calf Stretch - 40s each side",
    "Figure Four Stretch - 40s each side",
    "Child’s Pose - 45s",
  ];
}

export default function RoutineDetailScreen() {
  const params = useLocalSearchParams<{
    sport?: string;
    phase?: string;
    duration?: string;
    bodyPart?: string;
  }>();

  const sport = params.sport ?? "Running";
  const phase = params.phase ?? "Pre-workout";
  const duration = params.duration ?? "5 min";
  const bodyPart = params.bodyPart ?? "Lower Body";

  const exercises = buildSampleExercises(sport, phase);

  return (
    <AppScreen>
      <Text style={styles.title}>{sport} Routine</Text>
      <Text style={styles.subtitle}>
        {phase} • {duration} • {bodyPart}
      </Text>

      <AppCard>
        <Text style={styles.cardTitle}>Goal</Text>
        <Text style={styles.cardText}>
          A simple guided routine to help you prepare for movement or recover
          after training.
        </Text>
      </AppCard>

      <AppCard>
        <Text style={styles.cardTitle}>Exercises</Text>
        <View style={styles.list}>
          {exercises.map((exercise) => (
            <View key={exercise} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{exercise}</Text>
            </View>
          ))}
        </View>
      </AppCard>

      <View style={styles.footer}>
        <AppButton title="Start Routine" />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: typography.display,
    fontWeight: "700",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.body,
    color: colors.text.secondary,
    marginBottom: spacing.xl,
  },
  cardTitle: {
    fontSize: typography.body,
    fontWeight: "600",
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  cardText: {
    fontSize: typography.body,
    color: colors.text.secondary,
    lineHeight: 24,
  },
  list: {
    marginTop: spacing.sm,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: spacing.sm,
  },
  bullet: {
    color: colors.primary[500],
    marginRight: spacing.sm,
    fontSize: typography.body,
  },
  listText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: typography.body,
    lineHeight: 24,
  },
  footer: {
    marginTop: spacing.md,
  },
});
