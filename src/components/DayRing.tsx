import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';

import {
  formatClockTime,
  formatRemainingPhrase,
  getHourMarkers,
} from '../lib/dayProgress';
import { colors } from '../theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type DayRingProps = {
  completedPercent: number;
  minutesElapsed: number;
  minutesRemaining: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function DayRing({
  completedPercent,
  minutesElapsed,
  minutesRemaining,
}: DayRingProps) {
  const strokeOffset = useRef(new Animated.Value(0)).current;
  const { width, height } = useWindowDimensions();
  const shortestSide = Math.min(width, height);
  const ringDiameter = clamp(width * 0.7, shortestSide * 0.64, shortestSide * 0.78);
  const labelPadding = clamp(ringDiameter * 0.13, 26, 42);
  const svgSize = ringDiameter + labelPadding * 2;
  const strokeWidth = clamp(ringDiameter * 0.13, 18, 42);
  const center = svgSize / 2;
  const radius = (ringDiameter - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const markerRadius = radius + strokeWidth / 2 + labelPadding * 0.62;
  const hourMarkers = getHourMarkers(center, markerRadius);
  const clockFontSize = clamp(ringDiameter * 0.2, 32, 66);
  const remainingFontSize = clamp(ringDiameter * 0.082, 16, 28);
  const percentFontSize = clamp(ringDiameter * 0.06, 13, 20);
  const majorMarkerSize = clamp(ringDiameter * 0.042, 12, 16);
  const minorMarkerSize = clamp(ringDiameter * 0.033, 10, 13);
  const contentWidth = ringDiameter * 0.76;
  const centerGap = clamp(ringDiameter * 0.03, 8, 12);

  useEffect(() => {
    Animated.timing(strokeOffset, {
      toValue: circumference * (1 - completedPercent / 100),
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [circumference, completedPercent, strokeOffset]);

  return (
    <View style={[styles.container, { width: svgSize, height: svgSize }]}>
      <Svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={colors.ringTrack}
            strokeWidth={strokeWidth}
            fill="none"
          />
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke={colors.accent}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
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
            fontSize={marker.hour % 6 === 0 ? majorMarkerSize : minorMarkerSize}
            fontWeight={marker.hour % 6 === 0 ? '700' : '500'}
            textAnchor="middle"
            alignmentBaseline="middle"
            opacity={marker.hour % 6 === 0 ? 1 : 0.95}
          >
            {marker.label}
          </SvgText>
        ))}
      </Svg>

      <View
        style={[styles.centerContent, { width: contentWidth, rowGap: centerGap }]}
        pointerEvents="none"
      >
        <Text
          style={[styles.clockText, { fontSize: clockFontSize, lineHeight: clockFontSize * 1.05 }]}
          adjustsFontSizeToFit
          numberOfLines={1}
          minimumFontScale={0.72}
        >
          {formatClockTime(minutesElapsed)}
        </Text>
        <Text
          style={[
            styles.remainingText,
            { fontSize: remainingFontSize, lineHeight: remainingFontSize * 1.2 },
          ]}
        >
          {formatRemainingPhrase(minutesRemaining)}
        </Text>
        <Text
          style={[
            styles.percentText,
            { fontSize: percentFontSize, lineHeight: percentFontSize * 1.2 },
          ]}
        >
          {completedPercent.toFixed(1)}% completed
        </Text>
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
  },
  clockText: {
    color: colors.primaryText,
    fontWeight: '700',
    textAlign: 'center',
  },
  remainingText: {
    color: colors.primaryText,
    fontWeight: '600',
    textAlign: 'center',
  },
  percentText: {
    color: colors.mutedText,
    textAlign: 'center',
  },
});
