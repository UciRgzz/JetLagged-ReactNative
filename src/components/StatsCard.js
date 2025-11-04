import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { COLORS } from '../constants/colors';

export default function StatsCard({ icon, time, label }) {
  // 💨 Animación de movimiento suave para las burbujas
  const moveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(moveAnim, {
          toValue: 8,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(moveAnim, {
          toValue: -8,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.card}>
      {/* Burbujas animadas de fondo */}
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble1,
          { transform: [{ translateY: moveAnim }] },
        ]}
      />
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble2,
          { transform: [{ translateY: Animated.multiply(moveAnim, -1) }] },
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
    borderColor: '#E5D4F5',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
    overflow: 'hidden', // 🔥 importante para recortar burbujas dentro del borde
  },
  // 🌈 burbujas de fondo animadas
  bubble: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    opacity: 0.25,
  },
  bubble1: {
    backgroundColor: '#EAD9FF', // lila
    top: 10,
    left: 5,
  },
  bubble2: {
    backgroundColor: '#D3F8D3', // verde
    bottom: 0,
    right: 5,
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
    color: COLORS.textLight,
    textAlign: 'center',
    letterSpacing: 0.5,
    marginBottom: 4,
    zIndex: 2,
  },
  time: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    zIndex: 2,
  },
});
