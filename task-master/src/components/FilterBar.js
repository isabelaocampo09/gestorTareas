import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

const FILTERS = [
  { key: 'all', label: 'Todas' },
  { key: 'active', label: 'Pendientes' },
  { key: 'done', label: 'Completadas' },
  { key: 'urgente', label: '🔥 Urgentes' },
];

export const FilterBar = ({ filter, onFilter }) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.container}
  >
    {FILTERS.map(f => (
      <TouchableOpacity
        key={f.key}
        style={[styles.pill, filter === f.key && styles.pillActive]}
        onPress={() => onFilter(f.key)}
        activeOpacity={0.7}
      >
        <Text style={[styles.pillText, filter === f.key && styles.pillTextActive]}>
          {f.label}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 8, paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#FFFFFF', borderBottomWidth: 0.5, borderBottomColor: '#E2E8F0' },
  pill: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, borderWidth: 0.5, borderColor: '#CBD5E1', backgroundColor: '#FFFFFF' },
  pillActive: { backgroundColor: '#185FA5', borderColor: '#185FA5' },
  pillText: { fontSize: 13, color: '#64748B' },
  pillTextActive: { color: '#FFFFFF', fontWeight: '600' },
});
