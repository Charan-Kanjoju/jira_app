import { createSlice, } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { BoardState, Task } from "./types";

const STORAGE_KEY = "jira-lite";

const defaultState: BoardState = {
  states: ["Todo", "In Progress", "Completed"],
  tasks: [],
};

const loadState = (): BoardState => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : defaultState;
};

const saveState = (state: BoardState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const initialState = loadState();

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<Task>) {
      state.tasks.push(action.payload);
      saveState(state);
    },

    updateStates(state, action: PayloadAction<string[]>) {
      state.states = action.payload;
      saveState(state);
    },

    moveTask(
      state,
      action: PayloadAction<{ taskId: string; newStatus: string }>
    ) {
      const task = state.tasks.find((t) => t.id === action.payload.taskId);
      if (task) {
        task.status = action.payload.newStatus;
        saveState(state);
      }
    },
  },
});

export const { addTask, updateStates, moveTask } = boardSlice.actions;
export default boardSlice.reducer;
