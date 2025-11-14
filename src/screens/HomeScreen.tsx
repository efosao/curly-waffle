import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useTasks } from '../contexts/TasksContext';
import { Task } from '../types';
import TaskItem from '../components/TaskItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import Alert from "@blazejkustra/react-native-alert"

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { tasks, addTask, toggleTaskComplete, deleteTask, loading } =
    useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);

  // TODO: Implement filtering - filter tasks based on searchQuery
  let filteredTasks = tasks;

  // TODO: Implement sorting - sort tasks by priority (high -> medium -> low) and then by dueDate
  filteredTasks = filteredTasks.sort((a, b) => {
    return a.priority.localeCompare(b.priority);
  });

  const handleAddTask = async () => {
    // TODO: Implement add task functionality
    // Should show an input form or use Alert.prompt
    // Create a task with default values (priority: 'medium', completed: false)

    let task:Task|undefined = undefined
    Alert.prompt("Add Task", undefined, async inputText => {
      task = await addTask({
        title: inputText,
        description: '',
        dueDate: undefined,
        completed: false,
        priority: 'medium'
      })
    })

    console.log({ task })

    // const newTask = await addTask({
    //   title: '',
    //   description: '',
    //   priority: 'medium',
    //   completed: false,
    // });
    // console.log('newTask', newTask);

    // navigation.navigate('TaskDetail', { taskId: newTask.id });
  };

  const handleTaskPress = (task: Task) => {
    navigation.navigate('TaskDetail', { taskId: task.id });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading tasks...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search tasks..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTask}
          accessibilityLabel="Add new task">
          <Text style={styles.addButtonText}>+ Add Task</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onPress={() => handleTaskPress(item)}
            onToggleComplete={() => toggleTaskComplete(item.id)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No tasks yet. Add one to get started!
            </Text>
          </View>
        }
        contentContainerStyle={
          filteredTasks.length === 0 ? styles.emptyList : undefined
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#6200ee',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
    color: '#666',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  emptyList: {
    flexGrow: 1,
  },
});

export default HomeScreen;
