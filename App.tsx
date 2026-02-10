import React, { useCallback, useEffect, useMemo } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  StatusBar,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Provider } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { store } from './src/store';
import { useAppDispatch, useAppSelector } from './src/store/hooks';
import {
  addTodo,
  deleteTodo,
  editTodo,
  setTodos,
  toggleTodo,
  undoDelete,
} from './src/store/todosSlice';
import TodoItem from './src/components/TodoItem';
import AddTodo from './src/components/AddTodo';
import ProgressBar from './src/components/ProgressBar';
import { Todo } from './src/types';
import { colors } from './src/utils/colors';

const STORAGE_KEY = '@todos';

const TodoApp = () => {
  const dispatch = useAppDispatch();
  const todos = useAppSelector(state => state.todos.todos);
  const deletedTodo = useAppSelector(state => state.todos.deletedTodo);

  /* Initial load of tasks */
  useEffect(() => {
    loadTodos();
  }, []);

  /* Save tasks after every update */
  useEffect(() => {
    saveTodos();
  }, [todos]);

  /* load tasks from async storage */
  const loadTodos = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) dispatch(setTodos(JSON.parse(data)));
    } catch (error) {
      console.error('Failed to load todos:', error);
    }
  };

  /* save tasks into async storage */
  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Failed to save todos:', error);
    }
  };

  const handleAdd = useCallback(
    (text: string) => {
      dispatch(addTodo(text));
    },
    [dispatch],
  );

  const handleToggle = useCallback(
    (id: string) => {
      dispatch(toggleTodo(id));
    },
    [dispatch],
  );

  const handleDelete = useCallback(
    (id: string) => {
      dispatch(deleteTodo(id));
    },
    [dispatch],
  );

  const handleEdit = useCallback(
    (id: string, text: string) => {
      dispatch(editTodo({ id, text }));
    },
    [dispatch],
  );

  const handleUndo = useCallback(() => {
    dispatch(undoDelete());
  }, [dispatch]);

  const { completedCount, totalCount } = useMemo(() => {
    const completed = todos.filter(t => t.completed).length;
    return { completedCount: completed, totalCount: todos.length };
  }, [todos]);

  const renderItem = useCallback(
    ({ item }: { item: Todo }) => (
      <TodoItem
        todo={item}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    ),
    [handleToggle, handleDelete, handleEdit],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.title}>My Todos</Text>
      </View>

      <View style={styles.content}>
        <AddTodo onAdd={handleAdd} />
        {totalCount > 0 && (
          <ProgressBar completed={completedCount} total={totalCount} />
        )}

        <FlatList
          data={todos}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No todos yet!</Text>
              <Text style={styles.emptySubtext}>Add one to get started</Text>
            </View>
          }
        />

        {deletedTodo && (
          <TouchableOpacity onPress={handleUndo} style={styles.undoBar}>
            <Text style={styles.undoText}>TODO deleted</Text>
            <Text style={styles.undoButton}>UNDO</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const App = () => (
  <Provider store={store}>
    <TodoApp />
  </Provider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: colors.black,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  list: {
    paddingBottom: 20,
  },
  undoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.undoBar,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  undoText: {
    color: colors.white,
    fontSize: 14,
  },
  undoButton: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  empty: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});

export default App;
