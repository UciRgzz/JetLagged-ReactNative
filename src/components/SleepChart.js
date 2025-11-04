import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // 🌈 para el fondo suave del tab activo
import { COLORS } from '../constants/colors';

export default function SleepChart({ data }) {
  const { width: screenWidth } = useWindowDimensions();

  const containerWidth = Math.min(screenWidth - 80, 1000);
  const CHART_HEIGHT = 280;
  const ROW_HEIGHT = 35;

  const getXPosition = (hour) => {
    let normalizedHour = hour;
    if (hour < 12) normalizedHour = hour + 24;
    const minHour = 20;
    const maxHour = 32;
    const chartWidth = containerWidth - 60;
    return ((normalizedHour - minHour) / (maxHour - minHour)) * chartWidth;
  };

  const renderTimeLabels = () => {
    const labels = ['20', '21', '22', '23', '0', '1', '2'];
    return labels.map((label) => {
      const hour = parseInt(label);
      const displayHour = hour < 12 ? hour + 24 : hour;
      const xPos = getXPosition(displayHour);
      return (
        <View key={label} style={[styles.timeLabel, { left: xPos + 50 }]}>
          <Text style={styles.timeLabelText}>{label}</Text>
        </View>
      );
    });
  };

  const renderGridLines = () => {
    const lines = [20, 21, 22, 23, 24, 25, 26];
    return lines.map((hour) => {
      const xPos = getXPosition(hour);
      return (
        <View
          key={hour}
          style={[styles.gridLine, { left: xPos + 50 }]}
        />
      );
    });
  };

  const renderSleepBars = () => {
    return data.map((item, index) => {
      const startX = getXPosition(
        item.sleepStart < 12 ? item.sleepStart + 24 : item.sleepStart
      );
      const endX = getXPosition(
        item.sleepEnd < 12 ? item.sleepEnd + 24 : item.sleepEnd
      );
      const barWidth = endX - startX;
      const yPos = index * ROW_HEIGHT + 30;

      return (
        <View key={item.day} style={[styles.barRow, { top: yPos }]}>
          <Text style={styles.dayLabel}>{item.day}</Text>
          <View
            style={[
              styles.sleepBar,
              { left: startX + 50, width: barWidth },
            ]}
          >
            <View style={styles.sleepDot} />
            <Text style={styles.sleepEmoji}>😴</Text>
            <View style={[styles.sleepDot, styles.sleepDotEnd]} />
          </View>
        </View>
      );
    });
  };

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <Text style={styles.tab}>Day</Text>
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.tabGradient}
        >
          <Text style={styles.tabActive}>Week</Text>
        </LinearGradient>
        <Text style={styles.tab}>Month</Text>
        <Text style={styles.tab}>6M</Text>
      </View>

      {/* Time labels */}
      <View style={styles.timeLabelsContainer}>{renderTimeLabels()}</View>

      {/* Chart area */}
      <View style={[styles.chartArea, { height: CHART_HEIGHT }]}>
        {renderGridLines()}
        {renderSleepBars()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 20,
  },
  tab: {
    fontSize: 14,
    color: COLORS.textLight,
    fontWeight: '500',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  tabGradient: {
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  tabActive: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: '700',
    textAlign: 'center',
  },
  timeLabelsContainer: {
    height: 20,
    position: 'relative',
    marginBottom: 10,
  },
  timeLabel: {
    position: 'absolute',
    top: 0,
  },
  timeLabelText: {
    fontSize: 11,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  chartArea: {
    position: 'relative',
    width: '100%',
  },
  gridLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: COLORS.chartLine,
  },
  barRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    width: 40,
    textAlign: 'left',
  },
  sleepBar: {
    position: 'absolute',
    height: 28,
    backgroundColor: COLORS.sleepBar,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  sleepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  sleepDotEnd: {
    marginLeft: 'auto',
  },
  sleepEmoji: {
    fontSize: 16,
    position: 'absolute',
    left: '50%',
    marginLeft: -8,
  },
});
