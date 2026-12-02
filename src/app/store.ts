
import { configureStore } from '@reduxjs/toolkit';

import employeeReducer from '../features/employees/employeeSlice';

export const store = configureStore({
    reducer: {
        employees: employeeReducer,
    },
});

// Type of the complete Redux state
export type RootState = ReturnType<typeof store.getState>;

// Type of the dispatch function
export type AppDispatch = typeof store.dispatch;
