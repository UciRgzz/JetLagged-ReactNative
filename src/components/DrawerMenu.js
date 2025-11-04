import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Dimensions,
} from 'react-native';
import { COLORS } from '../constants/colors';

const { width } = Dimensions.get('window');

export default function DrawerMenu({ visible, onClose }) {
  const menuItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'sleep', icon: '💤', label: 'Sleep' },
    { id: 'leaderboard', icon: '📊', label: 'Leaderboard' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <View style={styles.drawer}>
          <View style={styles.drawerHeader}>
            <Text style={styles.drawerTitle}>JetLagged</Text>
          </View>

          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                item.id === 'home' && styles.menuItemActive
              ]}
              onPress={onClose}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[
                styles.menuLabel,
                item.id === 'home' && styles.menuLabelActive
              ]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  drawer: {
    width: width * 0.7,
    maxWidth: 300,
    height: '100%',
    backgroundColor: COLORS.cardBackground,
    paddingTop: 40,
  },
  drawerHeader: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  menuItemActive: {
    backgroundColor: COLORS.primaryLight,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuLabel: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  menuLabelActive: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
});