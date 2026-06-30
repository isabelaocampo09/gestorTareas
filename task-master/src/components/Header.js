import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Header = () => (
  <View style={styles.container}>
    <View style={styles.icon}>
      <Text style={styles.iconText}>✅</Text>
    </View>
    <Text style={styles.title}>Task Master</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  icon: {
    width: 34,
    height: 34,
    backgroundColor: '#185FA5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: { fontSize: 18 },
  title: { fontSize: 18, fontWeight: '700', color: '#0F172A' },
});
