
import React, { useEffect } from 'react';

import {
    NavigationContainer,
    CompositeScreenProps,
    DefaultTheme,
    DarkTheme,
} from '@react-navigation/native';

import {
    createNativeStackNavigator,
    NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
    createBottomTabNavigator,
    BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fetchEmployees } from '../features/employees/employeeThunks';

import EmployeeListScreen from '../screens/employees/EmployeeListScreen';
import EmployeeDetailsScreen from '../screens/employees/EmployeeDetailsScreen';
import AddEmployeeScreen from '../screens/employees/AddEmployeeScreen';
import EditEmployeeScreen from '../screens/employees/EditEmployeeScreen';

import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';
import DepartmentsScreen from '../screens/DepartmentsScreen';

import type { Employee } from '../types/employee';

import {
    useAppDispatch,
    useAppSelector,
} from '../hooks/reduxHooks';

export type MainTabParamList = {
    Home: undefined;
    Employees: undefined;
    Settings: undefined;
};

export type RootStackParamList = {
    MainTabs: undefined;
    AddEmployee: undefined;
    EmployeeDetails: { employee: Employee };
    EditEmployee: { employee: Employee };
    Departments: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
    const insets = useSafeAreaInsets();
    const isDarkMode = useAppSelector(state => state.theme.isDarkMode);

    const dispatch = useAppDispatch();

    const employees = useAppSelector(
        state => state.employees.employees,
    );

    const loading = useAppSelector(
        state => state.employees.loading,
    );

    useEffect(() => {
        if (employees.length === 0 && !loading) {
            dispatch(fetchEmployees());
        }
    }, [dispatch, employees.length, loading]);

    const colors = {
        primary: isDarkMode ? '#A5B4FC' : '#4338CA',
        inactive: isDarkMode ? '#94A3B8' : '#94A3B8',
        background: isDarkMode ? '#111827' : '#FFFFFF',
        border: isDarkMode ? '#374151' : '#EEF0F5',
        activeBackground: isDarkMode ? '#312E81' : '#EEF2FF',
    };

    return (
        <Tab.Navigator
            initialRouteName="Home"
            detachInactiveScreens={false}
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.inactive,

                tabBarStyle: {
                    height: 52 + insets.bottom,
                    paddingTop: 4,
                    paddingBottom: Math.max(insets.bottom, 4),
                    backgroundColor: colors.background,
                    borderTopWidth: 1,
                    borderTopColor: colors.border,
                    elevation: 12,
                },

                tabBarItemStyle: {
                    justifyContent: 'center',
                    alignItems: 'center',
                },

                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '700',
                    marginTop: 3,
                },

                tabBarIconStyle: {
                    marginTop: 2,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ focused, color }) => (
                        <View style={{
                            width: 48,
                            height: 30,
                            borderRadius: 12,
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: focused
                                ? colors.activeBackground
                                : 'transparent',
                        }}>
                            <Text style={{ color, fontSize: 21 }}>⌂</Text>
                        </View>
                    ),
                }}
            />

            <Tab.Screen
                name="Employees"
                component={EmployeeListScreen}
                options={{
                    tabBarLabel: 'Employees',
                    tabBarIcon: ({ focused, color }) => (
                        <View style={{
                            width: 48,
                            height: 30,
                            borderRadius: 12,
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: focused
                                ? colors.activeBackground
                                : 'transparent',
                        }}>
                            <Text style={{ color, fontSize: 21 }}>♙</Text>
                        </View>
                    ),
                }}
            />

            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    tabBarLabel: 'Settings',
                    tabBarIcon: ({ focused, color }) => (
                        <View style={{
                            width: 48,
                            height: 30,
                            borderRadius: 12,
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: focused
                                ? colors.activeBackground
                                : 'transparent',
                        }}>
                            <Text style={{ color, fontSize: 20 }}>⚙</Text>
                        </View>
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

function AppNavigator() {
    const isDarkMode = useAppSelector(
        state => state.theme.isDarkMode,
    );

    const navigationTheme = isDarkMode ? DarkTheme : DefaultTheme;

    const backgroundColor = isDarkMode ? '#111827' : '#F5F7FB';
    const cardColor = isDarkMode ? '#1F2937' : '#FFFFFF';
    const textColor = isDarkMode ? '#F9FAFB' : '#172033';

    return (
        <NavigationContainer theme={navigationTheme}>
            <Stack.Navigator
                initialRouteName="MainTabs"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: cardColor,
                    },
                    headerTintColor: textColor,
                    headerTitleStyle: {
                        fontWeight: '700',
                    },
                    contentStyle: {
                        backgroundColor,
                    },
                    headerBackTitle: '',
                }}
            >
                <Stack.Screen
                    name="MainTabs"
                    component={MainTabs}
                    options={{ headerShown: false }}
                />

                <Stack.Screen
                    name="EmployeeDetails"
                    component={EmployeeDetailsScreen}
                    options={{ title: 'Employee Details' }}
                />

                <Stack.Screen
                    name="AddEmployee"
                    component={AddEmployeeScreen}
                    options={{ title: 'Add Employee' }}
                />

                <Stack.Screen
                    name="EditEmployee"
                    component={EditEmployeeScreen}
                    options={{ title: 'Edit Employee' }}
                />

                <Stack.Screen
                    name="Departments"
                    component={DepartmentsScreen}
                    options={{ title: 'Departments' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export type EmployeeListScreenProps = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Employees'>,
    NativeStackScreenProps<RootStackParamList>
>;

export type HomeScreenProps = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Home'>,
    NativeStackScreenProps<RootStackParamList>
>;

export type SettingsScreenProps = CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, 'Settings'>,
    NativeStackScreenProps<RootStackParamList>
>;

export default AppNavigator;
