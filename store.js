// store.js

import { configureStore } from "@reduxjs/toolkit";
import todoReducer, { fetchTodos } from "./todoSlice.js";
import counterReducer from "./counterSlice.js";

const store = configureStore({
  reducer: {
    todos: todoReducer,
    counter: counterReducer,
  },
});

store.subscribe(() => {
  // Before fetch resolves
  console.log(store.getState().todos.status); // → 'loading'

  // After fetch resolves
  console.log(store.getState().todos.status); // → 'success'
  console.log(store.getState().todos.items); // → array of 5 todos
});

store.dispatch(fetchTodos());

export default store;
