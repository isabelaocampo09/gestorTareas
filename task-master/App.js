import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, ScrollView, StatusBar, View } from 'react-native';
import { Header } from './src/components/Header';
import { TaskInput } from './src/components/TaskInput';
import { TaskItem } from './src/components/TaskItem';
import { FilterBar } from './src/components/FilterBar';
import { StatsBar } from './src/components/StatsBar';

export const App = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setTasks([
      { id: '1', text: 'Finalizar propuesta del proyecto', category: 'trabajo', priority: 'alta', completed: false },
      { id: '2', text: 'Llamar al cliente para feedback', category: 'trabajo', priority: 'media', completed: false },
      { id: '3', text: 'Comprar mercado para la cena', category: 'compras', priority: 'baja', completed: false },
    ]);
  }, []);

  const handleAddTask = ({ text, category, priority }) => {
    setTasks(prev => [
      { id: Date.now().toString(), text, category, priority, completed: false },
      ...prev,
    ]);
  };

  const handleToggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const getFiltered = () => {
    if (filter === 'active') return tasks.filter(t => !t.completed);
    if (filter === 'done') return tasks.filter(t => t.completed);
    if (filter === 'urgente') return tasks.filter(t => t.priority === 'alta' && !t.completed);
    return tasks;
  };

  const filtered = getFiltered();
  const activeTasks = filtered.filter(t => !t.completed);
  const completedTasks = filtered.filter(t => t.completed);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <Header />
      <StatsBar tasks={tasks} />
      <FilterBar filter={filter} onFilter={setFilter} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <TaskInput onAddTask={handleAddTask} />

        {filter !== 'done' && (
          <>
            <Text style={styles.sectionTitle}>Pendientes ({activeTasks.length})</Text>
            {activeTasks.length === 0 ? (
              <Text style={styles.empty}>Sin tareas pendientes</Text>
            ) : (
              activeTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                />
              ))
            )}
          </>
        )}

        {(filter === 'all' || filter === 'done') && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
              Completadas ({completedTasks.length})
            </Text>
            {completedTasks.length === 0 ? (
              <Text style={styles.empty}>Ninguna completada aún</Text>
            ) : (
              completedTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                />
              ))
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  scroll: { padding: 20 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 10 },
  empty: { fontSize: 13, color: '#94A3B8', textAlign: 'center', paddingVertical: 16 },
});

export default App;
