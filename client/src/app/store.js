import { configureStore } from '@reduxjs/toolkit';
import { taskApi } from '../features/tasks/taskApi';
import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    [taskApi.reducerPath]: taskApi.reducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(taskApi.middleware),
});
