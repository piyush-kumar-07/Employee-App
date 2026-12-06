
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

import { Text } from 'react-native';

import EmployeeListScreen from '../screens/employees/EmployeeListScreen';
import EmployeeDetailsScreen from '../screens/employees/EmployeeDetailsScreen';
import AddEmployeeScreen from '../screens/employees/AddEmployeeScreen';
import EditEmployeeScreen from '../screens/employees/EditEmployeeScreen';

import HomeScreen from '../screens/HomeScreen';
import SettingsScreen from '../screens/SettingsScreen';

import type { Employee } from '../types/employee';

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
    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#4338CA',
                tabBarInactiveTintColor: '#94A3B8',
                tabBarStyle: {
                    height: 65,
                    paddingBottom: 9,
                    paddingTop: 7,
                    backgroundColor: '#FFFFFF',
                    borderTopColor: '#E8ECF3',
                    elevation: 10,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ color, fontSize: 21 }}>⌂</Text>
                    ),
                }}
            />

            <Tab.Screen
                name="Employees"
                component={EmployeeListScreen}
                options={{
                    tabBarLabel: 'Employees',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ color, fontSize: 21 }}>♙</Text>
                    ),
                }}
            />

            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    tabBarLabel: 'Settings',
                    tabBarIcon: ({ color }) => (
                        <Text style={{ color, fontSize: 20 }}>⚙</Text>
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

export default AppNavigator;
