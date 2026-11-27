import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Platform, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { TodoItem, FilterType, TaskCategory, TodoStats } from '../types/todo';
import { loadStoredTodos, saveStoredTodos } from '../utils/storage';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const useTodos = () => {
  const { user } = useAuth();
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const todosRef = useRef<TodoItem[]>([]);
  todosRef.current = todos;
  const [filter, setFilter] = useState<FilterType>('all');
  const [loading, setLoading] = useState<boolean>(true);

  // Trigger tactile haptic feedback safely
  const triggerHaptic = useCallback(async (type: 'light' | 'medium' | 'success' = 'light') => {
    if (Platform.OS === 'web') return;
    try {
      if (type === 'success') {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else if (type === 'medium') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } else {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch {
      // Ignore unsupported platforms
    }
  }, []);

  // Fetch todos (Cloud if logged in, local AsyncStorage if not)
  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      if (user?.id) {
        // Fetch from Supabase
        const { data, error } = await supabase
          .from('todos')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) {
          console.warn('Supabase fetch todos error:', error.message);
        } else if (data) {
          const mapped: TodoItem[] = data.map((row: any) => ({
            id: row.id,
            title: row.title,
            completed: row.completed,
            category: row.category as TaskCategory,
            createdAt: new Date(row.created_at).getTime(),
          }));
          setTodos(mapped);
        }
      } else {
        // Guest mode: load from AsyncStorage
        const data = await loadStoredTodos();
        setTodos(data);
      }
    } catch (err) {
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  // Add todo
  const addTodo = useCallback(
    async (title: string, category: TaskCategory = 'general') => {
      const trimmed = title.trim();
      if (!trimmed) return;

      const tempId = Date.now().toString() + '-' + Math.random().toString(36).substring(2, 7);
      const newTodo: TodoItem = {
        id: tempId,
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
        category,
      };

      // Optimistic local update
      setTodos((prev) => [newTodo, ...prev]);
      triggerHaptic('medium');

      if (user?.id) {
        // Persist to Supabase
        const { data, error } = await supabase
          .from('todos')
          .insert({
            user_id: user.id,
            title: trimmed,
            completed: false,
            category,
          })
          .select()
          .single();

        if (error) {
          console.warn('Supabase insert error:', error.message);
          // Revert optimistic update so UI reflects actual database state
          setTodos((prev) => prev.filter((item) => item.id !== tempId));
          Alert.alert('Kayıt Hatası', 'Görev Supabase veritabanına kaydedilemedi.');
        } else if (data) {
          // Replace tempId with actual UUID from Supabase
          setTodos((prev) =>
            prev.map((item) => (item.id === tempId ? { ...item, id: data.id } : item))
          );
        }
      } else {
        // Persist to AsyncStorage in guest mode
        setTodos((prev) => {
          saveStoredTodos(prev);
          return prev;
        });
      }
    },
    [user?.id, triggerHaptic]
  );

  // Toggle completed state
  const toggleTodo = useCallback(
    async (id: string) => {
      const target = todosRef.current.find((t) => t.id === id);
      if (!target) return;
      const isNowCompleted = !target.completed;

      setTodos((prev) => {
        const updated = prev.map((t) => {
          if (t.id === id) {
            return {
              ...t,
              completed: isNowCompleted,
              completedAt: isNowCompleted ? Date.now() : undefined,
            };
          }
          return t;
        });

        if (!user?.id) {
          saveStoredTodos(updated);
        }
        return updated;
      });

      triggerHaptic(isNowCompleted ? 'success' : 'light');

      if (user?.id && UUID_REGEX.test(id)) {
        const { error } = await supabase
          .from('todos')
          .update({ completed: isNowCompleted })
          .eq('id', id);

        if (error) {
          console.warn('Supabase update error:', error.message);
        }
      }
    },
    [user?.id, triggerHaptic]
  );

  // Delete a todo
  const deleteTodo = useCallback(
    async (id: string) => {
      setTodos((prev) => {
        const updated = prev.filter((t) => t.id !== id);
        if (!user?.id) {
          saveStoredTodos(updated);
        }
        return updated;
      });
      triggerHaptic('medium');

      if (user?.id && UUID_REGEX.test(id)) {
        const { error } = await supabase.from('todos').delete().eq('id', id);
        if (error) {
          console.warn('Supabase delete error:', error.message);
        }
      }
    },
    [user?.id, triggerHaptic]
  );

  // Sync local offline todos to cloud once user logs in
  const syncLocalTodosToCloud = useCallback(async () => {
    if (!user?.id) return;
    const local = await loadStoredTodos();
    if (local.length === 0) return;

    const rows = local.map((t) => ({
      user_id: user.id,
      title: t.title,
      completed: t.completed,
      category: t.category || 'general',
    }));

    const { error } = await supabase.from('todos').insert(rows);
    if (error) {
      console.warn('Supabase sync error:', error.message);
      throw error;
    }
    await fetchTodos();
  }, [user?.id, fetchTodos]);

  // Filtered list
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });
  }, [todos, filter]);

  // Statistics
  const stats: TodoStats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, active, completionRate };
  }, [todos]);

  return {
    todos,
    filteredTodos,
    loading,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    stats,
    syncLocalTodosToCloud,
    refreshTodos: fetchTodos,
    isCloudSynced: Boolean(user?.id),
  };
};
