import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';

import { formatClockTime, formatRemainingPhrase, hourMarkers } from '../lib/dayProgress';
import { colors } from '../theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type DayRingProps = {
  completedPercent: number;
  minutesElapsed: number;
  minutesRemaining: number;
};

const RING_SIZE = 320;
const STROKE_WIDTH = 42;
const CENTER = RING_SIZE / 2;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function DayRing({
  completedPercent,
  minutesElapsed,
  minutesRemaining,
}: DayRingProps) {
  const strokeOffset = useRef(
    new Animated.Value(CIRCUMFERENCE * (1 - completedPercent / 100))
  ).current;
  const { width } = useWindowDimensions();
  const scale = Math.min(1, width / 390);

  useEffect(() => {
    Animated.timing(strokeOffset, {
      toValue: CIRCUMFERENCE * (1 - completedPercent / 100),
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [completedPercent, strokeOffset]);

  return (
    <View style={styles.container}>
      <Svg
        width={RING_SIZE * scale}
        height={RING_SIZE * scale}
        viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
      >
        <G rotation="-90" origin={`${CENTER}, ${CENTER}`}>
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            stroke={colors.ringTrack}
            strokeWidth={STROKE_WIDTH}
            fill="none"
          />
          <AnimatedCircle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            stroke={colors.accent}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
            strokeDashoffset={strokeOffset}
            fill="none"
          />
        </G>

        {hourMarkers.map((marker) => (
          <SvgText
            key={marker.hour}
            x={marker.x}
            y={marker.y}
            fill={marker.hour % 6 === 0 ? colors.primaryText : colors.mutedText}
            fontSize={marker.hour % 6 === 0 ? 14 : 12}
            fontWeight={marker.hour % 6 === 0 ? '700' : '500'}
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {marker.label}
          </SvgText>
        ))}
      </Svg>

      <View style={styles.centerContent} pointerEvents="none">
        <Text style={styles.clockText}>{formatClockTime(minutesElapsed)}</Text>
        <Text style={styles.remainingText}>
          {formatRemainingPhrase(minutesRemaining)}
        </Text>
        <Text style={styles.percentText}>{completedPercent.toFixed(1)}% completed</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    position: 'absolute',
    alignItems: 'center',
    gap: 10,
  },
  clockText: {
    color: colors.primaryText,
    fontSize: 54,
    lineHeight: 58,
    fontWeight: '700',
  },
  remainingText: {
    color: colors.primaryText,
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '600',
    textAlign: 'center',
  },
  percentText: {
    color: colors.mutedText,
    fontSize: 18,
    lineHeight: 22,
  },
});
