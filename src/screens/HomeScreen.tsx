
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import type { HomeScreenProps } from '../navigation/AppNavigator';

function HomeScreen({ navigation }: HomeScreenProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to EmployeeApp</Text>
            <Text style={styles.subtitle}>
                Manage your employees from one place.
            </Text>

            <Text
                style={styles.link}
                onPress={() => navigation.navigate('Employees')}
            >
                View Employees →
            </Text>

            <Text
                style={styles.link}
                onPress={() => navigation.navigate('AddEmployee')}
            >
                + Add Employee
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
        justifyContent: 'center',
        padding: 24,
    },
    title: {
        fontSize: 25,
        fontWeight: '800',
        color: '#172033',
    },
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 8,
    },
    link: {
        color: '#4338CA',
        fontWeight: '700',
        marginTop: 24,
        fontSize: 16,
    },
});

export default HomeScreen;
