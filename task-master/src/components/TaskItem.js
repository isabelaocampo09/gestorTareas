import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CAT_STYLES = {
  personal: { bg: '#EEEDFE', text: '#3C3489' },
  trabajo:  { bg: '#E6F1FB', text: '#0C447C' },
  salud:    { bg: '#EAF3DE', text: '#27500A' },
  compras:  { bg: '#FAEEDA', text: '#633806' },
  otro:     { bg: '#F1EFE8', text: '#444441' },
};

const PRI_STYLES = {
  alta:  { bg: '#FCEBEB', text: '#791F1F' },
  media: { bg: '#FAEEDA', text: '#633806' },
  baja:  { bg: '#EAF3DE', text: '#27500A' },
};

const CAT_LABELS = { personal: 'Personal', trabajo: 'Trabajo', salud: 'Salud', compras: 'Compras', otro: 'Otro' };
const PRI_LABELS = { alta: 'Alta', media: 'Media', baja: 'Baja' };

export const TaskItem = ({ task, onToggleTask, onDeleteTask }) => {
  const cat = CAT_STYLES[task.category] || CAT_STYLES.otro;
  const pri = PRI_STYLES[task.priority] || PRI_STYLES.media;

  return (
    <View style={[styles.card, task.completed && styles.cardDone]}>
      <TouchableOpacity
        style={[styles.checkbox, task.completed && styles.checkboxDone]}
        onPress={() => onToggleTask(task.id)}
        activeOpacity={0.7}
      >
        {task.completed && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.body}>
        <Text style={[styles.text, task.completed && styles.textDone]}>{task.text}</Text>
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: cat.bg }]}>
            <Text style={[styles.badgeText, { color: cat.text }]}>{CAT_LABELS[task.category] || task.category}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: pri.bg }]}>
            <Text style={[styles.badgeText, { color: pri.text }]}>{PRI_LABELS[task.priority] || task.priority}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.deleteBtn} onPress={() => onDeleteTask(task.id)} activeOpacity={0.7}>
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, marginBottom: 10, alignItems: 'flex-start', borderWidth: 0.5, borderColor: '#F1F5F9', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.03, shadowRadius: 4, elevation: 1 },
  cardDone: { opacity: 0.6 },
  checkbox: { width: 22, height: 22, borderWidth: 1.5, borderColor: '#94A3B8', borderRadius: 6, marginRight: 12, justifyContent: 'center', alignItems: 'center', marginTop: 1 },
  checkboxDone: { backgroundColor: '#185FA5', borderColor: '#185FA5' },
  check: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  body: { flex: 1 },
  text: { fontSize: 14, color: '#334155', lineHeight: 20 },
  textDone: { textDecorationLine: 'line-through', color: '#94A3B8' },
  badges: { flexDirection: 'row', gap: 6, marginTop: 8 },
  badge: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 20 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  deleteBtn: { backgroundColor: '#EF4444', width: 30, height: 30, borderRadius: 6, justifyContent: 'center', alignItems: 'center', marginLeft: 8, marginTop: 1 },
  deleteIcon: { fontSize: 13 },
});
