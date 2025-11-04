import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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
      {/* 🌅 Fondo degradado superior */}
      <LinearGradient
        colors={['#F8C670', '#FFF9F3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      />

      {/* Menú lateral */}
      <DrawerMenu visible={drawerVisible} onClose={() => setDrawerVisible(false)} />

      {/* Encabezado */}
      <Header onMenuPress={() => setDrawerVisible(true)} />

      {/* Contenido principal */}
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
        {/* === SECCIÓN SLEEP === */}
        <View style={styles.section}>
          <SleepChart data={sleepData} />

          {/* 🔽 Aumentamos el espacio debajo del gráfico */}
          <View style={{ height: 25 }} />

          {/* Tarjetas estadísticas */}
          <View style={styles.statsContainer}>
            <StatsCard icon="⏰" time="8h42min" label="AVG TIME IN BED" />
            <StatsCard icon="🚗" time="7h42min" label="AVG TIME SLEEP" />
          </View>
        </View>

        {/* === SECCIÓN WELLNESS === */}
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
    zIndex: -1,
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
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
});
