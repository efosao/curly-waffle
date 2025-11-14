import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

interface TasksContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<Task>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  loading: boolean;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

const STORAGE_KEY = '@tasks';

export const TasksProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  // Load tasks from AsyncStorage on mount
  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      try {
        const taskResultStr = await AsyncStorage.getItem(STORAGE_KEY);
        if (taskResultStr) {
          setTasks(JSON.parse(taskResultStr));
        }
      } catch (error) {
        console.error('Error loading tasks:', error);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const addTask = async (task: Omit<Task, 'id' | 'createdAt'>) => {
    // Implementation needed
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return newTask;
  };

  // TODO: Implement updateTask
  const updateTask = async (id: string, updates: Partial<Task>) => {
    // Implementation needed
    const updatedTask = tasks.find(t => t.id === id);
    if (updatedTask) {
      const updatedTaskData = { ...updatedTask, ...updates };
      const updatedTasks = tasks.map(t => t.id === id ? updatedTaskData : t);
      setTasks(updatedTasks);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    }
  };

  // TODO: Implement deleteTask
  const deleteTask = async (id: string) => {
    const newTasks = tasks.filter(t => t.id !== id);
    setTasks(newTasks);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
  };

  // TODO: Implement toggleTaskComplete
  const toggleTaskComplete = async (id: string) => {
    const updatedTask = tasks.find(t => t.id === id);
    if (updatedTask) {
      const updatedTaskData = { ...updatedTask, completed: !updatedTask.completed };
      const updatedTasks = tasks.map(t => t.id === id ? updatedTaskData : t);
      setTasks(updatedTasks);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    }
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskComplete,
        loading,
      }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};

