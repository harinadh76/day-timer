import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { DayRing } from './src/components/DayRing';
import { useMinuteProgress } from './src/hooks/useMinuteProgress';
import { formatRemainingTime } from './src/lib/dayProgress';
import { colors } from './src/theme';

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function App() {
  const progress = useMinuteProgress();
  const { width, height } = useWindowDimensions();
  const shortestSide = Math.min(width, height);
  const horizontalPadding = width * 0.06;
  const topPadding = height * 0.028;
  const bottomPadding = height * 0.035;
  const headerGap = height * 0.008;
  const eyebrowSize = clamp(width * 0.04, 12, 16);
  const eyebrowSpacing = clamp(width * 0.006, 1.5, 3);
  const dateFontSize = clamp(width * 0.105, 30, 52);
  const dateLineHeight = dateFontSize * 1.08;
  const cardVerticalPadding = height * 0.025;
  const cardHorizontalPadding = width * 0.055;
  const cardRadius = width * 0.07;
  const cardLabelSize = clamp(width * 0.043, 13, 17);
  const cardValueSize = clamp(width * 0.095, 28, 40);
  const sectionGap = clamp(height * 0.02, 12, 28);
  const cardWidth = width - horizontalPadding * 2;
  const dividerSpacing = width * 0.045;
  const contentMaxWidth = Math.min(560, width * 0.94);
  const labelSpacing = clamp(height * 0.008, 6, 10);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View
        style={[
          styles.container,
          {
            paddingHorizontal: horizontalPadding,
            paddingTop: topPadding,
            paddingBottom: bottomPadding,
            rowGap: sectionGap,
          },
        ]}
      >
        <View style={[styles.header, { gap: headerGap, maxWidth: contentMaxWidth }]}>
          <Text
            style={[
              styles.eyebrow,
              { fontSize: eyebrowSize, letterSpacing: eyebrowSpacing },
            ]}
          >
            TODAY
          </Text>
          <Text style={[styles.dateText, { fontSize: dateFontSize, lineHeight: dateLineHeight }]}>
            {progress.dayLabel}
          </Text>
        </View>

        <View style={styles.ringWrapper}>
          <DayRing
            completedPercent={progress.completedPercent}
            minutesElapsed={progress.minutesElapsed}
            minutesRemaining={progress.minutesRemaining}
          />
        </View>

        <View
          style={[
            styles.summaryCard,
            {
              width: cardWidth,
              maxWidth: contentMaxWidth,
              borderRadius: cardRadius,
              paddingVertical: cardVerticalPadding,
              paddingHorizontal: cardHorizontalPadding,
              minHeight: shortestSide * 0.24,
            },
          ]}
        >
          <View style={styles.summaryColumn}>
            <Text
              style={[
                styles.summaryLabel,
                { fontSize: cardLabelSize, marginBottom: labelSpacing },
              ]}
            >
              Remaining
            </Text>
            <Text
              style={[
                styles.summaryValue,
                { fontSize: cardValueSize, lineHeight: cardValueSize * 1.05 },
              ]}
              adjustsFontSizeToFit
              numberOfLines={1}
              minimumFontScale={0.8}
            >
              {formatRemainingTime(progress.minutesRemaining)}
            </Text>
          </View>
          <View style={[styles.summaryDivider, { marginHorizontal: dividerSpacing }]} />
          <View style={styles.summaryColumn}>
            <Text
              style={[
                styles.summaryLabel,
                { fontSize: cardLabelSize, marginBottom: labelSpacing },
              ]}
            >
              Completed
            </Text>
            <Text
              style={[
                styles.summaryValue,
                { fontSize: cardValueSize, lineHeight: cardValueSize * 1.05 },
              ]}
              adjustsFontSizeToFit
              numberOfLines={1}
              minimumFontScale={0.8}
            >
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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  header: {
    alignSelf: 'stretch',
  },
  eyebrow: {
    color: colors.mutedText,
    fontWeight: '500',
  },
  dateText: {
    color: colors.primaryText,
    fontWeight: '700',
  },
  ringWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    width: '100%',
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  summaryColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  summaryLabel: {
    color: colors.mutedText,
    textTransform: 'uppercase',
    letterSpacing: 1.8,
  },
  summaryValue: {
    color: colors.primaryText,
    fontWeight: '700',
  },
  summaryDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: colors.outline,
  },
});
