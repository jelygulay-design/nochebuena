
// EDIT TASK SCREEN
import { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
} from 'react-native';

import { useTasks } from '../context/TaskContext';
import styles from './EditTaskStyle';

// EDIT TASK COMPONENT
export default function EditTask({ navigation, route }) {
  const { updateTask } = useTasks();

  // GET SELECTED TASK
  const task = route.params.task;

  // FORM STATES
  const [assignment, setAssignment] = useState(task.assignment);
  const [subject, setSubject] = useState(task.subject);
  const [deadline, setDeadline] = useState(task.deadline);
  const [error, setError] = useState('');

  // UPDATE TASK FUNCTION
  const handleUpdateTask = () => {
    if (
      assignment.trim() === '' ||
      subject.trim() === '' ||
      deadline.trim() === ''
    ) {
      setError('Please fill in all fields.');
      return;
    }

    setError('');

    updateTask({
      ...task,
      assignment: assignment.trim(),
      subject: subject.trim(),
      deadline: deadline.trim(),
    });

    navigation.goBack();
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* HEADER */}
      <Text style={styles.smallTitle}>STUDENT PLANNER</Text>
      <Text style={styles.title}>Edit Assignment</Text>
      <Text style={styles.subtitle}>
        Update your assignment details.
      </Text>

      {/* EDIT FORM */}
      <View style={styles.formCard}>
        <Text style={styles.label}>Assignment Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Assignment Name"
          placeholderTextColor="#9AA7B5"
          value={assignment}
          onChangeText={(text) => {
            setAssignment(text);
            setError('');
          }}
        />

        <Text style={styles.label}>Subject</Text>
        <TextInput
          style={styles.input}
          placeholder="Subject"
          placeholderTextColor="#9AA7B5"
          value={subject}
          onChangeText={(text) => {
            setSubject(text);
            setError('');
          }}
        />

        <Text style={styles.label}>Deadline</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. November 30, 2026"
          placeholderTextColor="#9AA7B5"
          value={deadline}
          onChangeText={(text) => {
            setDeadline(text);
            setError('');
          }}
        />

        {/* ERROR MESSAGE */}
        {error !== '' && (
          <Text style={styles.errorText}>
            ⚠️ {error}
          </Text>
        )}

        {/* SAVE CHANGES BUTTON */}
        <Pressable
          style={styles.updateButton}
          onPress={handleUpdateTask}
        >
          <Text style={styles.buttonText}>
            Save Changes
          </Text>
        </Pressable>

        {/* BACK BUTTON */}
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            ← Back
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
