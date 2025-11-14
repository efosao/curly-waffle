import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,

} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { useTasks } from '../contexts/TasksContext';
import { TaskPriority } from '../types';
import { SafeAreaView } from 'react-native-safe-area-context';
import Alert from '@blazejkustra/react-native-alert';
import { Picker } from '@react-native-picker/picker';

type TaskDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TaskDetail'
>;
type TaskDetailScreenRouteProp = RouteProp<RootStackParamList, 'TaskDetail'>;

const TaskDetailScreen = () => {
  const navigation = useNavigation<TaskDetailScreenNavigationProp>();
  const route = useRoute<TaskDetailScreenRouteProp>();
  const { tasks, updateTask, deleteTask } = useTasks();
  const taskId = route.params?.taskId;

  const task = tasks.find(t => t.id === taskId);

  const [isEditing, setIsEditing] = useState(false);
  const defaultTask = {
    title: '',
    description: '',
    priority: 'medium',
    completed: false,
  }
  const [editedTask, setEditedTask] = useState(task || defaultTask);

  // TODO: Implement form state management for editing
  // TODO: Implement save functionality
  // TODO: Implement delete with confirmation
  // TODO: Implement priority selector

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Task not found</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView}>
        {/* TODO: Implement editable form fields */}
        {
          isEditing ? (
            <>
              <View style={styles.section}>

                <Text style={styles.label}>Title</Text>
                <TextInput style={styles.input} value={editedTask?.title || ''} onChangeText={text => setEditedTask({ ...editedTask, title: text })} />
              </View>
              <View style={styles.section}>
                <Text style={styles.label}>Description</Text>
                <TextInput style={styles.input} value={editedTask?.description || ''} onChangeText={text => setEditedTask({ ...editedTask, description: text })} />
              </View>
              <View style={styles.section}>
                <Text style={styles.label}>Priority</Text>
                <Picker selectedValue={editedTask.priority as TaskPriority}
                  onValueChange={
                    (value: TaskPriority, idx) => {
                      setEditedTask({
                        ...editedTask,
                        priority: value
                      })
                    }
                  }>
                  <Picker.Item label='low' value="low"></Picker.Item>
                  <Picker.Item label='medium' value="medium"></Picker.Item>
                  <Picker.Item label='high' value="high"></Picker.Item>
                </Picker>
              </View>
            </>
          ) : (
            <>
              <View style={styles.section}>
                <Text style={styles.label}>Title</Text>
                <Text style={styles.value}>{task.title}</Text>
              </View>
              <View style={styles.section}>
                <Text style={styles.label}>Description</Text>
                <Text style={styles.value}>
                  {task.description || 'No description'}
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>Priority</Text>
                <Text style={styles.value}>{task.priority}</Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.label}>Status</Text>
                <Text style={styles.value}>
                  {task.completed ? 'Completed' : 'Pending'}
                </Text>
              </View>

              {task.dueDate && (
                <View style={styles.section}>
                  <Text style={styles.label}>Due Date</Text>
                  <Text style={styles.value}>
                    {new Date(task.dueDate).toLocaleDateString()}
                  </Text>
                </View>
              )}
            </>
          )
        }

      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.editButton]}
          onPress={() => setIsEditing(!isEditing)}>
          <Text style={styles.buttonText}>
            {isEditing ? 'Cancel' : 'Edit'}
          </Text>
        </TouchableOpacity>
        {isEditing ? <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={async () => {
            if (!taskId) return;
            await updateTask(taskId, {
              title: editedTask.title,
              description: editedTask.description,
              priority: editedTask.priority as TaskPriority
            })
            setIsEditing(false)
          }}>
          <Text style={styles.buttonText}>Save</Text>
        </TouchableOpacity> : <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => {
            Alert.alert("Delete Task", `This will delete task - "${task.title}"?`,
              [
                {
                  text: "Cancel",
                  style: "cancel",
                  "isPreferred": true
                },
                {
                  text: "Delete",
                  style: "destructive",
                  onPress: async () => {
                    taskId ? await deleteTask(taskId) : null;
                    navigation.pop(1)
                  }
                }
              ]
            )
          }}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
        }
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    fontSize: 16,
    color: '#000',
    borderWidth: 1,
    borderColor: 'e0e0e0',
    borderRadius: 8,
    padding: 8,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#000',
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#6200ee',
  },
  deleteButton: {
    backgroundColor: '#d32f2f',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
    color: '#d32f2f',
  },
});

export default TaskDetailScreen;

