
import React from 'react';
import {
    NavigationContainer,
    CompositeScreenProps,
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
import { fetchEmployees } from '../features/employees/employeeThunks';

import EmployeeListScreen from '../screens/employees/EmployeeListScreen';
import EmployeeDetailsScreen from '../screens/employees/EmployeeDetailsScreen';
import AddEmployeeScreen from '../screens/employees/AddEmployeeScreen';
import EditEmployeeScreen from '../screens/employees/EditEmployeeScreen';

import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';

import type { Employee } from '../types/employee';


import { useEffect } from 'react';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
    const insets = useSafeAreaInsets();

    const dispatch = useAppDispatch();

    const employees = useAppSelector(
        state => state.employees.employees,
    );

    const loading = useAppSelector(
        state => state.employees.loading,
    );

    // Fetch employees when the tab navigator mounts
    useEffect(() => {
        if (employees.length === 0 && !loading) {
            dispatch(fetchEmployees());
        }
    }, [dispatch, employees.length, loading]);

    return (

        <Tab.Navigator
            initialRouteName="Home"
            detachInactiveScreens={false}
            screenOptions={{
                headerShown: false,

                tabBarActiveTintColor: '#4338CA',
                tabBarInactiveTintColor: '#94A3B8',

                tabBarStyle: {
                    height: 52 + insets.bottom,
                    paddingTop: 4,
                    paddingBottom: Math.max(insets.bottom, 4),
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderTopColor: '#EEF0F5',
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
                        <View
                            style={{
                                width: 48,
                                height: 30,
                                borderRadius: 12,
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: focused ? '#EEF2FF' : 'transparent',
                            }}
                        >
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
                        <View
                            style={{
                                width: 48,
                                height: 30,
                                borderRadius: 12,
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: focused ? '#EEF2FF' : 'transparent',
                            }}
                        >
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
                        <View
                            style={{
                                width: 48,
                                height: 30,
                                borderRadius: 12,
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: focused ? '#EEF2FF' : 'transparent',
                            }}
                        >
                            <Text style={{ color, fontSize: 20 }}>⚙</Text>
                        </View>
                    ),
                }}
            />
        </Tab.Navigator>

    );
}
function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="MainTabs"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#FFFFFF',
                    },
                    headerTintColor: '#172033',
                    headerTitleStyle: {
                        fontWeight: '700',
                    },
                    contentStyle: {
                        backgroundColor: '#F5F7FB',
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

export default AppNavigator
