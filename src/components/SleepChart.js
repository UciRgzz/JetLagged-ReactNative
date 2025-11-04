import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

export default function SleepChart() {
  const { width: screenWidth } = useWindowDimensions();
  const containerWidth = Math.min(screenWidth - 80, 1000);
  const CHART_HEIGHT = 260;
  const ROW_HEIGHT = 34;

  const getXPosition = (hour) => {
    let normalizedHour = hour;
    if (hour < 12) normalizedHour = hour + 24;
    const minHour = 20;
    const maxHour = 32;
    const chartWidth = containerWidth - 60;
    return ((normalizedHour - minHour) / (maxHour - minHour)) * chartWidth;
  };

  // Datos de sueño exactos + emojis personalizados
  const sleepData = [
    { day: 'Tue', sleepStart: 21, sleepEnd: 29, emoji: '😀' },
    { day: 'Wed', sleepStart: 22.5, sleepEnd: 30.5, emoji: '😴' },
    { day: 'Thu', sleepStart: 22, sleepEnd: 29.5, emoji: '😏' },
    { day: 'Fri', sleepStart: 20.5, sleepEnd: 28, emoji: '😀' },
    { day: 'Sat', sleepStart: 23, sleepEnd: 31, emoji: '😣' },
    { day: 'Sun', sleepStart: 21, sleepEnd: 29, emoji: '😀' },
    { day: 'Mon', sleepStart: 22, sleepEnd: 30, emoji: '😴' },
  ];

  const renderTopBand = () => {
    const labels = ['20', '21', '22', '23', '0', '1', '2'];
    return (
      <View style={styles.topBand}>
        {labels.map((label) => (
          <Text key={label} style={styles.topBandText}>
            {label}
          </Text>
        ))}
      </View>
    );
  };

  const renderGridLines = () => {
    const lines = [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32];
    return lines.map((hour) => {
      const xPos = getXPosition(hour);
      return <View key={hour} style={[styles.gridLine, { left: xPos + 50 }]} />;
    });
  };

  const renderSleepBars = () => {
    return sleepData.map((item, index) => {
      const startX = getXPosition(item.sleepStart);
      const endX = getXPosition(item.sleepEnd);
      const barWidth = endX - startX;
      const yPos = index * ROW_HEIGHT + 38;

      return (
        <View key={item.day} style={[styles.barRow, { top: yPos }]}>
          <Text style={styles.dayLabel}>{item.day}</Text>
          <View
            style={[styles.sleepBar, { left: startX + 50, width: barWidth }]}
          >
            <Text style={styles.sleepEmoji}>{item.emoji}</Text>
          </View>
        </View>
      );
    });
  };

  return (
    <View style={styles.container}>
      {/* 🔽 margen superior aumentado */}
      <View style={[styles.chartBox, { marginTop: 35 }]}>
        <Text style={[styles.title, { marginBottom: 12 }]}>Sleep</Text>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <Text style={styles.tab}>Day</Text>
          <View style={styles.tabOutlined}>
            <Text style={styles.tabActive}>Week</Text>
          </View>
          <Text style={styles.tab}>Month</Text>
          <Text style={styles.tab}>6M</Text>
        </View>

        {/* Franja amarilla */}
        {renderTopBand()}

        {/* Área del gráfico */}
        <View style={[styles.chartArea, { height: CHART_HEIGHT }]}>
          {renderGridLines()}
          {renderSleepBars()}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%' },

  chartBox: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },

  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 10,
  },
  tab: {
    fontSize: 13,
    color: COLORS.textLight,
    fontWeight: '500',
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  tabOutlined: {
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tabActive: {
    fontSize: 13,
    color: '#000',
    fontWeight: '700',
    textAlign: 'center',
  },

  topBand: {
    backgroundColor: COLORS.sleepBar,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 4,
    marginBottom: 10,
    marginHorizontal: 40,
  },
  topBandText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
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
    color: '#000',
    width: 40,
    textAlign: 'left',
  },
  sleepBar: {
    position: 'absolute',
    height: 26,
    backgroundColor: COLORS.sleepBar,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: 6,
  },
  sleepEmoji: {
    fontSize: 16,
  },
});
