import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { DayRing } from './src/components/DayRing';
import { useMinuteProgress } from './src/hooks/useMinuteProgress';
import { formatRemainingTime } from './src/lib/dayProgress';
import { colors } from './src/theme';

export default function App() {
  const progress = useMinuteProgress();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>TODAY</Text>
          <Text style={styles.dateText}>{progress.dayLabel}</Text>
        </View>

        <View style={styles.ringWrapper}>
          <DayRing
            completedPercent={progress.completedPercent}
            minutesElapsed={progress.minutesElapsed}
            minutesRemaining={progress.minutesRemaining}
          />
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryColumn}>
            <Text style={styles.summaryLabel}>Remaining</Text>
            <Text style={styles.summaryValue}>
              {formatRemainingTime(progress.minutesRemaining)}
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryColumn}>
            <Text style={styles.summaryLabel}>Completed</Text>
            <Text style={styles.summaryValue}>
              {progress.completedPercent.toFixed(1)}%
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  header: {
    gap: 8,
  },
  eyebrow: {
    color: colors.mutedText,
    fontSize: 16,
    letterSpacing: 2.6,
  },
  dateText: {
    color: colors.primaryText,
    fontSize: 42,
    lineHeight: 48,
    fontWeight: '700',
  },
  ringWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 28,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  summaryColumn: {
    flex: 1,
    gap: 8,
  },
  summaryLabel: {
    color: colors.mutedText,
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1.8,
  },
  summaryValue: {
    color: colors.primaryText,
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '700',
  },
  summaryDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: colors.outline,
    marginHorizontal: 18,
  },
});
