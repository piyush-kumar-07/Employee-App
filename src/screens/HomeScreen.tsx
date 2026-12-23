
import React, { useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
} from 'react-native';

import { useAppSelector } from '../hooks/reduxHooks';
import type { HomeScreenProps } from '../navigation/AppNavigator';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function HomeScreen({ navigation }: HomeScreenProps) {
    const employees = useAppSelector(
        state => state.employees.employees,
    );
    const insets = useSafeAreaInsets();

    const departments = useMemo(() => {
        return new Set(
            employees
                .map(employee => employee.company?.department)
                .filter(Boolean),
        ).size;
    }, [employees]);

    const recentEmployees = [...employees].slice(-4).reverse();

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={[
                styles.content,
                { paddingTop: insets.top + 12 },
            ]}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>WELCOME BACK 👋</Text>
                    <Text style={styles.heading}>Dashboard</Text>
                    <Text style={styles.subtitle}>
                        Here's what's happening today.
                    </Text>
                </View>

                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>HR</Text>
                </View>
            </View>

            {/* Overview */}
            <Text style={styles.sectionTitle}>Overview</Text>

            <View style={styles.statsRow}>
                <View style={[styles.statCard, styles.departmentCard]}>
                    <Text style={styles.departmentIcon}>▦</Text>

                    <Text style={styles.departmentNumber}>
                        {departments}
                    </Text>

                    <Text style={styles.departmentLabel}>
                        Departments
                    </Text>
                </View>



            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Quick Actions</Text>

            <View style={styles.actionsContainer}>
                <Pressable
                    style={styles.actionCard}
                    onPress={() => navigation.navigate('AddEmployee')}
                >
                    <View style={[styles.actionIcon, styles.addIcon]}>
                        <Text style={styles.actionIconText}>＋</Text>
                    </View>

                    <View style={styles.actionInfo}>
                        <Text style={styles.actionTitle}>
                            Add Employee
                        </Text>
                        <Text style={styles.actionSubtitle}>
                            Register a new employee
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>

                <Pressable
                    style={styles.actionCard}
                    onPress={() => navigation.navigate('Employees')}
                >
                    <View style={[styles.actionIcon, styles.viewIcon]}>
                        <Text style={styles.actionIconText}>☷</Text>
                    </View>

                    <View style={styles.actionInfo}>
                        <Text style={styles.actionTitle}>
                            Employee Directory
                        </Text>
                        <Text style={styles.actionSubtitle}>
                            View and manage employees
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </Pressable>
            </View>

            {/* Recent Employees */}
            <View style={styles.recentHeader}>
                <View>
                    <Text style={styles.sectionTitle}>
                        Recent Employees
                    </Text>
                    <Text style={styles.recentSubtitle}>
                        Your employee directory
                    </Text>
                </View>

                <Pressable
                    onPress={() => navigation.navigate('Employees')}
                >
                    <Text style={styles.seeAll}>See All →</Text>
                </Pressable>
            </View>

            {recentEmployees.length > 0 ? (
                recentEmployees.map(employee => {
                    const initials =
                        `${employee.firstName?.[0] ?? ''}${employee.lastName?.[0] ?? ''}`
                            .toUpperCase();

                    return (
                        <Pressable
                            key={employee.id}
                            style={styles.employeeRow}
                            onPress={() =>
                                navigation.navigate('EmployeeDetails', {
                                    employee,
                                })
                            }
                        >
                            <View style={styles.employeeAvatar}>
                                <Text style={styles.employeeAvatarText}>
                                    {initials || '?'}
                                </Text>
                            </View>

                            <View style={styles.employeeInfo}>
                                <Text style={styles.employeeName}>
                                    {employee.firstName} {employee.lastName}
                                </Text>
                                <Text style={styles.employeeRole}>
                                    {employee.company?.title ?? 'Employee'}
                                </Text>
                            </View>

                            <Text style={styles.arrow}>›</Text>
                        </Pressable>
                    );
                })
            ) : (
                <View style={styles.emptyCard}>
                    <Text style={styles.emptyText}>
                        No employees available yet.
                    </Text>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },
    content: {
        padding: 20,
        paddingBottom: 30,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 12,
    },
    greeting: {
        color: '#64748B',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1.3,
    },
    heading: {
        color: '#172033',
        fontSize: 29,
        fontWeight: '800',
        marginTop: 7,
    },
    subtitle: {
        color: '#64748B',
        fontSize: 13,
        marginTop: 5,
    },
    avatar: {
        width: 49,
        height: 49,
        borderRadius: 16,
        backgroundColor: '#E0E7FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: '#4338CA',
        fontSize: 15,
        fontWeight: '800',
    },
    sectionTitle: {
        color: '#172033',
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 15,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 13,
        marginBottom: 29,
    },
    statCard: {
        flex: 1,
        minHeight: 145,
        padding: 17,
        borderRadius: 18,
        justifyContent: 'space-between',
    },
    employeeCard: {
        backgroundColor: '#4338CA',
    },
    departmentCard: {
        flex: 1,
        minHeight: 145,
        padding: 17,
        borderRadius: 18,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        justifyContent: 'space-between',

        // Shadow (Android + iOS)
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.06,
        shadowRadius: 6,
    },

    departmentIcon: {
        fontSize: 23,
        color: '#4338CA',
    },

    departmentNumber: {
        fontSize: 31,
        fontWeight: '800',
        color: '#172033',
    },

    departmentLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
    },
    statIcon: {
        fontSize: 23,
        color: '#FFFFFF',
    },
    statNumber: {
        fontSize: 31,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    statLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    actionsContainer: {
        gap: 12,
        marginBottom: 29,
    },
    actionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8ECF3',
    },
    actionIcon: {
        width: 45,
        height: 45,
        borderRadius: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addIcon: {
        backgroundColor: '#E0E7FF',
    },
    viewIcon: {
        backgroundColor: '#DCFCE7',
    },
    actionIconText: {
        fontSize: 25,
        color: '#4338CA',
        fontWeight: '700',
    },
    actionInfo: {
        flex: 1,
        marginLeft: 13,
    },
    actionTitle: {
        color: '#172033',
        fontSize: 14,
        fontWeight: '800',
    },
    actionSubtitle: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 4,
    },
    arrow: {
        color: '#94A3B8',
        fontSize: 25,
        marginLeft: 8,
    },
    recentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    recentSubtitle: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: -9,
    },
    seeAll: {
        color: '#4338CA',
        fontSize: 12,
        fontWeight: '700',
    },
    employeeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 13,
        borderRadius: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E8ECF3',
    },
    employeeAvatar: {
        width: 43,
        height: 43,
        borderRadius: 13,
        backgroundColor: '#EEF2FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    employeeAvatarText: {
        color: '#4338CA',
        fontSize: 13,
        fontWeight: '800',
    },
    employeeInfo: {
        flex: 1,
        marginLeft: 12,
    },
    employeeName: {
        color: '#172033',
        fontSize: 13,
        fontWeight: '800',
    },
    employeeRole: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 4,
    },
    emptyCard: {
        backgroundColor: '#FFFFFF',
        padding: 22,
        borderRadius: 14,
        alignItems: 'center',
    },
    emptyText: {
        color: '#64748B',
        fontSize: 13,
    },
});

export default HomeScreen;
