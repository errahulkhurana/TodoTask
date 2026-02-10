import React, { memo, useCallback, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Animated,
} from 'react-native';
import { Todo } from '../types';
import { colors } from '../utils/colors';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

const TodoItem = memo(({ todo, onToggle, onDelete, onEdit }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [itemText, setItemText] = useState(todo.text);
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setItemText(todo.text);
  }, [todo.text]);

  /* scale animation for better UX  */
  const handlePress = useCallback(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onToggle(todo.id);
  }, [todo.id, onToggle, scaleAnim]);

  const handleEdit = useCallback(() => {
    if (itemText.trim()) {
      onEdit(todo.id, itemText.trim());
      setIsEditing(false);
    }
  }, [todo.id, itemText, onEdit]);

  return (
    <Animated.View
      style={[styles.container, { transform: [{ scale: scaleAnim }] }]}
    >
      <TouchableOpacity onPress={handlePress} style={styles.checkbox}>
        <View style={[styles.checkboxInner, todo.completed && styles.checked]}>
          {todo.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          style={styles.input}
          value={itemText}
          onChangeText={setItemText}
          onBlur={handleEdit}
          onSubmitEditing={handleEdit}
          autoFocus
        />
      ) : (
        <TouchableOpacity style={styles.textContainer}>
          <Text style={[styles.text, todo.completed && styles.completedText]}>
            {todo.text}
          </Text>
        </TouchableOpacity>
      )}

      {!todo.completed && (
        <TouchableOpacity
          onPress={() => setIsEditing(true)}
          style={styles.editBtn}
          hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}
        >
          <Text style={styles.editText}>✎</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={() => onDelete(todo.id)}
        style={styles.deleteBtn}
      >
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    marginVertical: 4,
    borderRadius: 12,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  checkbox: {
    marginRight: 12,
  },
  checkboxInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: {
    backgroundColor: colors.primary,
  },
  checkmark: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: colors.text,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,
    color: colors.text,
  },
  deleteBtn: {
    marginLeft: 12,
    padding: 4,
  },
  deleteText: {
    fontSize: 20,
    color: colors.red,
  },
  editBtn: {
    marginLeft: 12,
    padding: 4,
  },
  editText: {
    fontSize: 20,
    color: colors.primary,
    transform: [{ rotate: '90deg' }],
  },
});

export default TodoItem;
