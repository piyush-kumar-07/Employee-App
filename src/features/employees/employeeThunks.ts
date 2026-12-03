
import { createAsyncThunk } from '@reduxjs/toolkit';

import {
    getEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
} from '../../services/employeeServices';

import type { Employee } from '../../types/employee';

import type { CreateEmployeeInput } from '../../services/employeeServices';
import type { RootState } from '../../app/store';

// Fetch all employees
export const fetchEmployees = createAsyncThunk<
    Employee[],//return  or pending
    void,// argument or fulfilled
    { rejectValue: string }//rejection 
>(
    'employees/fetchEmployees',
    async (_, { rejectWithValue }) => {
        try {
            const employees = await getEmployees();
            return employees;
        } catch (error) {
            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : 'Failed to fetch employees',
            );
        }
    },
);

// Add a new employee
export const addEmployee = createAsyncThunk<
    Employee,
    CreateEmployeeInput,
    { rejectValue: string }
>(
    'employees/addEmployee',
    async (employee, { rejectWithValue }) => {
        try {
            return await createEmployee(employee);
        } catch (error) {
            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : 'Failed to add employee',
            );
        }
    },
);

// Update an existing employee
// Update an employee
export const editEmployee = createAsyncThunk<
    Employee,
    { id: number; employee: CreateEmployeeInput },
    {
        rejectValue: string;
        state: RootState;
    }
>(
    'employees/editEmployee',

    async ({ id, employee }, { rejectWithValue, getState }) => {
        try {
            const state = getState();

            // Check whether employee was created locally
            const isLocallyCreated =
                state.employees.locallyCreatedEmployeeIds.includes(id);

            // CASE 1: Locally created employee
            if (isLocallyCreated) {
                const existingEmployee =
                    state.employees.employees.find(
                        item => item.id === id,
                    );

                if (!existingEmployee) {
                    return rejectWithValue('Employee not found');
                }

                return {
                    ...existingEmployee,
                    firstName: employee.firstName,
                    lastName: employee.lastName,
                    email: employee.email,
                    phone: employee.phone,
                    company: {
                        ...existingEmployee.company,
                        department: employee.department,
                        title: employee.title,
                    },
                };
            }

            // CASE 2: Existing DummyJSON employee
            return await updateEmployee(id, employee);

        } catch (error) {
            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : 'Failed to update employee',
            );
        }
    },
);

// Delete an employee
export const removeEmployee = createAsyncThunk<
    number,
    number,
    { rejectValue: string }
>(
    'employees/removeEmployee',
    async (id, { rejectWithValue }) => {
        try {
            await deleteEmployee(id);
            return id;
        } catch (error) {
            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : 'Failed to delete employee',
            );
        }
    },
);
