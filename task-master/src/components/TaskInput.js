import React, { useState } from 'react';
import {
  View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, ScrollView,
} from 'react-native';

const CATEGORIES = [
  { key: 'personal', label: 'Personal', color: '#7F77DD', bg: '#EEEDFE' },
  { key: 'trabajo', label: 'Trabajo', color: '#185FA5', bg: '#E6F1FB' },
  { key: 'salud', label: 'Salud', color: '#27500A', bg: '#EAF3DE' },
  { key: 'compras', label: 'Compras', color: '#633806', bg: '#FAEEDA' },
  { key: 'otro', label: 'Otro', color: '#5F5E5A', bg: '#F1EFE8' },
];

const PRIORITIES = [
  { key: 'alta', label: 'Alta', color: '#791F1F', bg: '#FCEBEB' },
  { key: 'media', label: 'Media', color: '#633806', bg: '#FAEEDA' },
  { key: 'baja', label: 'Baja', color: '#27500A', bg: '#EAF3DE' },
];

export const TaskInput = ({ onAddTask }) => {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('personal');
  const [priority, setPriority] = useState('media');

  const handleAdd = () => {
    if (text.trim().length === 0) {
      Alert.alert('Campo vacío', 'La descripción de la tarea no puede estar vacía.');
      return;
    }
    onAddTask({ text: text.trim(), category, priority });
    setText('');
  };

  return (
    <View style={styles.card}>
      <TextInput
        style={styles.input}
        placeholder="Describe tu nueva tarea..."
        placeholderTextColor="#94A3B8"
        value={text}
        onChangeText={setText}
        multiline
        onSubmitEditing={handleAdd}
      />

      <Text style={styles.subLabel}>Categoría</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
        {CATEGORIES.map(c => (
          <TouchableOpacity
            key={c.key}
            style={[styles.chip, { backgroundColor: category === c.key ? c.bg : '#F8FAFC', borderColor: category === c.key ? c.color : '#CBD5E1' }]}
            onPress={() => setCategory(c.key)}
          >
            <Text style={{ fontSize: 12, color: category === c.key ? c.color : '#64748B', fontWeight: category === c.key ? '700' : '400' }}>
              {c.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.subLabel}>Prioridad</Text>
      <View style={styles.priorityRow}>
        {PRIORITIES.map(p => (
          <TouchableOpacity
            key={p.key}
            style={[styles.priorityChip, { backgroundColor: priority === p.key ? p.bg : '#F8FAFC', borderColor: priority === p.key ? p.color : '#CBD5E1', flex: 1 }]}
            onPress={() => setPriority(p.key)}
          >
            <Text style={{ fontSize: 13, color: priority === p.key ? p.color : '#64748B', fontWeight: priority === p.key ? '700' : '400', textAlign: 'center' }}>
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAdd} activeOpacity={0.8}>
        <Text style={styles.buttonText}>+ Agregar tarea</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 12, fontSize: 15, color: '#334155', minHeight: 60, textAlignVertical: 'top', marginBottom: 14 },
  subLabel: { fontSize: 12, fontWeight: '600', color: '#64748B', marginBottom: 8 },
  row: { flexDirection: 'row', marginBottom: 14 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  priorityRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  priorityChip: { paddingVertical: 8, borderRadius: 8, borderWidth: 1 },
  button: { backgroundColor: '#185FA5', borderRadius: 8, paddingVertical: 13, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
});
