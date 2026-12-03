
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Employee } from '../../types/employee';

import {
    fetchEmployees,
    addEmployee,
    editEmployee,
    removeEmployee,
} from './employeeThunks';
import type { RootState } from '../../app/store';

type EmployeeState = {
    employees: Employee[];
    loading: boolean;
    error: string | null;
    deletedEmployeeIds: number[];
    locallyCreatedEmployeeIds: number[];
};

const initialState: EmployeeState = {
    employees: [],
    loading: false,
    error: null,
    deletedEmployeeIds: [],
    locallyCreatedEmployeeIds: [],
};

const employeeSlice = createSlice({
    name: 'employees',
    initialState,

    // Synchronous reducers
    reducers: {
        employeeAddedLocally: (state, action: PayloadAction<Employee>) => {
            const exists = state.employees.some(
                employee => employee.id === action.payload.id,
            );

            if (!exists) {
                state.employees.unshift(action.payload);
            }
        },

        employeeUpdatedLocally: (state, action: PayloadAction<Employee>) => {
            const index = state.employees.findIndex(
                employee => employee.id === action.payload.id,
            );

            if (index !== -1) {
                state.employees[index] = action.payload;
            } else {
                state.employees.unshift(action.payload);
            }
        },

        employeeDeletedLocally: (state, action: PayloadAction<number>) => {
            if (!state.deletedEmployeeIds.includes(action.payload)) {
                state.deletedEmployeeIds.push(action.payload);
            }

            state.employees = state.employees.filter(
                employee => employee.id !== action.payload,
            );
        },
    },

    // Asynchronous thunk handlers
    extraReducers: builder => {
        // FETCH EMPLOYEES
        builder
            .addCase(fetchEmployees.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchEmployees.fulfilled, (state, action) => {
                state.loading = false;

                const currentEmployees = new Map(
                    state.employees.map(employee => [employee.id, employee]),
                );

                const apiEmployees = action.payload
                    .filter(
                        employee => !state.deletedEmployeeIds.includes(employee.id),
                    )
                    .map(employee => currentEmployees.get(employee.id) ?? employee);

                const apiIds = new Set(action.payload.map(employee => employee.id));

                const locallyAddedEmployees = state.employees.filter(
                    employee =>
                        !apiIds.has(employee.id) &&
                        !state.deletedEmployeeIds.includes(employee.id),
                );

                state.employees = [...locallyAddedEmployees, ...apiEmployees];
            })
            .addCase(fetchEmployees.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? 'Unable to fetch employees';
            });

        // ADD EMPLOYEE
        builder
            .addCase(addEmployee.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addEmployee.fulfilled, (state, action) => {
                state.loading = false;

                state.employees.unshift(action.payload);

                state.locallyCreatedEmployeeIds.push(action.payload.id);
            })
            .addCase(addEmployee.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? 'Unable to add employee';
            });

        // EDIT EMPLOYEE
        builder
            .addCase(editEmployee.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(editEmployee.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.employees.findIndex(
                    employee => employee.id === action.payload.id,
                );

                if (index !== -1) {
                    state.employees[index] = action.payload;
                }

                // Employee was successfully saved.
                // It is no longer a locally pending edit.
                state.locallyCreatedEmployeeIds =
                    state.locallyCreatedEmployeeIds.filter(
                        id => id !== action.payload.id,
                    );
            })
            .addCase(editEmployee.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? 'Unable to update employee';
            });

        // DELETE EMPLOYEE
        builder
            .addCase(removeEmployee.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeEmployee.fulfilled, (state, action) => {
                state.loading = false;

                if (!state.deletedEmployeeIds.includes(action.payload)) {
                    state.deletedEmployeeIds.push(action.payload);
                }

                state.employees = state.employees.filter(
                    employee => employee.id !== action.payload,
                );
            })
            .addCase(removeEmployee.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? 'Unable to delete employee';
            });
    },
});

export const {
    employeeAddedLocally,
    employeeUpdatedLocally,
    employeeDeletedLocally,
} = employeeSlice.actions;

export default employeeSlice.reducer;
