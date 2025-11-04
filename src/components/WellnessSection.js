import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';
import { wellnessData } from '../data/sleepData';

export default function WellnessSection() {
  const WellnessCard = ({ data }) => (
    <View style={styles.cardContainer}>
      <View style={styles.circle}>
        {/* Título arriba */}
        <Text style={styles.label}>{data.label}</Text>

        {/* Valor y unidad abajo */}
        <View style={styles.valueContainer}>
          <Text style={styles.value}>{data.value}</Text>
          <Text style={styles.unit}>{data.unit}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.title}>Wellness</Text>

        <View style={styles.cardsContainer}>
          <WellnessCard data={wellnessData.statistic} />
          <WellnessCard data={wellnessData.coaching} />
          <WellnessCard data={wellnessData.relaxation} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 2,
    borderColor: '#6EC1FF', // 🔵 contorno azul
    borderRadius: 20,
    backgroundColor: COLORS.cardBackground,
    marginHorizontal: 20,
    marginTop: 20,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
    textAlign: 'center',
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
    backgroundColor: '#BBDDF9',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
    paddingVertical: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginBottom: 6, // espacio entre label y valor
  },
  valueContainer: {
    alignItems: 'center',
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    color: '#000',
    lineHeight: 28,
  },
  unit: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
});
