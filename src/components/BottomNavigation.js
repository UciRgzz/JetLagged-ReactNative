import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../constants/colors';

export default function BottomNavigation() {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'sleep', icon: '😴', label: 'Sleep' },
    { id: 'add', icon: '+', label: '' },
    { id: 'stats', icon: '📊', label: 'Stats' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          style={styles.tab}
          onPress={() => setActiveTab(tab.id)}
        >
          {tab.id === 'add' ? (
            <View style={styles.addButton}>
              <Text style={styles.addIcon}>{tab.icon}</Text>
            </View>
          ) : (
            <>
              <Text style={styles.icon}>{tab.icon}</Text>
              {tab.label && (
                <Text
                  style={[
                    styles.label,
                    activeTab === tab.id && styles.labelActive,
                  ]}
                >
                  {tab.label}
                </Text>
              )}
            </>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: 8,
    paddingTop: 8,
    paddingHorizontal: 8,
    justifyContent: 'space-around',
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    minWidth: 60,
  },
  addButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 30,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
  },
  addIcon: {
    fontSize: 32,
    color: COLORS.cardBackground,
    fontWeight: '300',
  },
  label: {
    fontSize: 10,
    color: COLORS.textLight,
  },
  labelActive: {
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
});