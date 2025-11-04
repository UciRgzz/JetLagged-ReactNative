import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../constants/colors';
import { wellnessData } from '../data/sleepData';

export default function WellnessSection() {
  const WellnessCard = ({ data }) => (
    <View style={styles.cardContainer}>
      <View style={styles.circle}>
        <Text style={styles.value}>{data.value}</Text>
        <Text style={styles.unit}>{data.unit}</Text>
      </View>
      <Text style={styles.label}>{data.label}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wellness</Text>

      <View style={styles.cardsContainer}>
        <WellnessCard data={wellnessData.statistic} />
        <WellnessCard data={wellnessData.coaching} />
        <WellnessCard data={wellnessData.relaxation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#BBDDF9', // 🎨 azul suave para todas las burbujas
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  unit: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
