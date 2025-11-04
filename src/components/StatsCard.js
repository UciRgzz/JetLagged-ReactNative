import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../constants/colors';

export default function StatsCard({ icon, time, label }) {
  const moveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Movimiento más sutil y fluido
    Animated.loop(
      Animated.sequence([
        Animated.timing(moveAnim, {
          toValue: 4,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(moveAnim, {
          toValue: -4,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // Detectar tipo de tarjeta
  const isSleepCard = label.toUpperCase().includes('SLEEP');
  const borderColor = isSleepCard ? COLORS.wellnessGreen : COLORS.wellnessPurple;

  // 🎨 Colores de burbujas pastel suaves
  const bubbleColor1 = isSleepCard ? '#a2d7b7ff' : '#c5b0e7ff'; // verde claro o lila claro
  const bubbleColor2 = isSleepCard ? '#9becc5ff' : '#d4bdeaff';
  const bubbleColor3 = isSleepCard ? '#a3e0baff' : '#ccb1e7ff';

  return (
    <View style={[styles.card, { borderColor }]}>
      {/* 💨 Burbujas suaves animadas */}
      <Animated.View
        style={[
          styles.bubble,
          {
            backgroundColor: bubbleColor1,
            top: 10,
            left: 10,
            transform: [{ translateY: moveAnim }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.bubble,
          {
            backgroundColor: bubbleColor2,
            bottom: 12,
            right: 15,
            transform: [{ translateY: Animated.multiply(moveAnim, -1) }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.bubble,
          {
            backgroundColor: bubbleColor3,
            top: 25,
            right: 40,
            transform: [{ translateY: moveAnim }],
          },
        ]}
      />

      {/* Contenido principal */}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    borderWidth: 2,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    overflow: 'hidden',
  },
  bubble: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 60,
    opacity: 0.2, // más tenue
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    zIndex: 2,
  },
  icon: {
    fontSize: 28,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginBottom: 4,
    zIndex: 2,
  },
  time: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    zIndex: 2,
  },
});
