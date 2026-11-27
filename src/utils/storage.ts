import AsyncStorage from '@react-native-async-storage/async-storage';
import { TodoItem } from '../types/todo';

const STORAGE_KEY = '@glass_todos_v1';

const INITIAL_TODOS: TodoItem[] = [
  {
    id: 'demo-1',
    title: 'Glassmorphism tasarımını keşfet ✨',
    completed: true,
    createdAt: Date.now() - 3600000 * 2,
    completedAt: Date.now() - 3600000,
    category: 'creative',
  },
  {
    id: 'demo-2',
    title: 'Yeni bir görev ekle ve cam efektini hisset 🔮',
    completed: false,
    createdAt: Date.now() - 3600000,
    category: 'general',
  },
  {
    id: 'demo-3',
    title: 'Bugünün hedeflerini tamamla 🚀',
    completed: false,
    createdAt: Date.now(),
    category: 'work',
  },
];

export const loadStoredTodos = async (): Promise<TodoItem[]> => {
  try {
    const rawData = await AsyncStorage.getItem(STORAGE_KEY);
    if (rawData !== null) {
      const parsed = JSON.parse(rawData);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    // First launch fallback
    await saveStoredTodos(INITIAL_TODOS);
    return INITIAL_TODOS;
  } catch (error) {
    console.error('AsyncStorage load error:', error);
    return INITIAL_TODOS;
  }
};

export const saveStoredTodos = async (todos: TodoItem[]): Promise<boolean> => {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    return true;
  } catch (error) {
    console.error('AsyncStorage save error:', error);
    return false;
  }
};
