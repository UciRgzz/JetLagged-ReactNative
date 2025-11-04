import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // ✅ Importa el gradiente
import { COLORS } from '../constants/colors';
import Header from '../components/Header';
import DrawerMenu from '../components/DrawerMenu';
import SleepChart from '../components/SleepChart';
import StatsCard from '../components/StatsCard';
import WellnessSection from '../components/WellnessSection';
import { sleepData } from '../data/sleepData';

export default function SleepScreen() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const { width } = useWindowDimensions();

  const contentPadding = width > 768 ? 40 : 20;
  const maxWidth = width > 1200 ? 1200 : width;

  return (
    <View style={styles.container}>
      {/* 🌅 Fondo degradado superior con curva */}
      <LinearGradient
        colors={['#F9C76E', '#FFF9F0']}
        style={styles.headerGradient}
      />

      {/* Menú lateral */}
      <DrawerMenu
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
      />

      {/* Encabezado */}
      <Header onMenuPress={() => setDrawerVisible(true)} />

      {/* Contenido scrollable */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: contentPadding,
            maxWidth: maxWidth,
            alignSelf: 'center',
            width: '100%',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Sleep Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sleep</Text>

          {/* Gráfico de sueño */}
          <View style={styles.chartContainer}>
            <SleepChart data={sleepData} />
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <StatsCard
              icon="⏰"
              time="8h42min"
              label="AVG TIME IN BED"
            />
            <StatsCard
              icon="🚗"
              time="7h42min"
              label="AVG TIME SLEEP"
            />
          </View>
        </View>

        {/* Wellness Section */}
        <WellnessSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    borderBottomLeftRadius: 90,
    borderBottomRightRadius: 90,
    zIndex: -1, // 🔥 esto hace que quede detrás del contenido
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    paddingTop: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  chartContainer: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFD699',
    padding: 16,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
});
