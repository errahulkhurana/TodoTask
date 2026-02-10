import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo } from '../types';

interface TodosState {
  todos: Todo[];
  deletedTodo: Todo | null;
}

const initialState: TodosState = {
  todos: [],
  deletedTodo: null,
};

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    /* load tasks */
    setTodos: (state, action: PayloadAction<Todo[]>) => {
      state.todos = action.payload;
    },
    /* add task */
    addTodo: (state, action: PayloadAction<string>) => {
      state.todos.push({
        id: Date.now().toString(),
        text: action.payload,
        completed: false,
        createdAt: Date.now(),
      });
    },
    /* toggle completed/uncompleted task */
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    /* edit task based on id */
    editTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.id);
      if (todo) todo.text = action.payload.text;
    },
    /* delete task by id */
    deleteTodo: (state, action: PayloadAction<string>) => {
      const index = state.todos.findIndex(t => t.id === action.payload);
      if (index !== -1) {
        state.deletedTodo = state.todos[index];
        state.todos.splice(index, 1);
      }
    },
    /* undo deleted task */
    undoDelete: state => {
      if (state.deletedTodo) {
        state.todos.push(state.deletedTodo);
        state.deletedTodo = null;
      }
    },
  },
});

export const {
  setTodos,
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  undoDelete,
} = todosSlice.actions;
export default todosSlice.reducer;
