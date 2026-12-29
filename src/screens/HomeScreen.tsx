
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

function HomeScreen({ navigation }: HomeScreenProps) {
    const employees = useAppSelector(
        state => state.employees.employees,
    );

    const isDarkMode = useAppSelector(
        state => state.theme.isDarkMode,
    );

    const styles = getStyles(isDarkMode);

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
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerContent}>
                    <Text style={styles.greeting}>
                        WELCOME BACK 👋
                    </Text>

                    <Text style={styles.heading}>
                        Dashboard
                    </Text>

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
                <View style={styles.statCard}>
                    <Text style={styles.statIcon}>♙</Text>

                    <Text style={styles.statNumber}>
                        {employees.length}
                    </Text>

                    <Text style={styles.statLabel}>
                        Employees
                    </Text>
                </View>

                <View style={styles.departmentCard}>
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
            <Text style={styles.sectionTitle}>
                Quick Actions
            </Text>

            <View style={styles.actionsContainer}>
                <Pressable
                    style={({ pressed }) => [
                        styles.actionCard,
                        pressed && styles.pressed,
                    ]}
                    onPress={() => navigation.navigate('AddEmployee')}
                    accessibilityRole="button"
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
                    style={({ pressed }) => [
                        styles.actionCard,
                        pressed && styles.pressed,
                    ]}
                    onPress={() => navigation.navigate('Employees')}
                    accessibilityRole="button"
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
                    hitSlop={10}
                    accessibilityRole="button"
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
                            style={({ pressed }) => [
                                styles.employeeRow,
                                pressed && styles.pressed,
                            ]}
                            onPress={() =>
                                navigation.navigate('EmployeeDetails', {
                                    employee,
                                })
                            }
                            accessibilityRole="button"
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

                                <Text
                                    style={styles.employeeRole}
                                    numberOfLines={1}
                                >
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

const getStyles = (isDarkMode: boolean) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#111827' : '#F5F7FB',
        },

        content: {
            paddingHorizontal: 20,
            paddingTop: 12,
            paddingBottom: 30,
        },

        // Header
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 32,
            marginTop: 12,
        },

        headerContent: {
            flex: 1,
        },

        greeting: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 11,
            fontWeight: '800',
            letterSpacing: 1.4,
        },

        heading: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 30,
            fontWeight: '800',
            marginTop: 7,
            letterSpacing: -0.7,
        },

        subtitle: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 13,
            marginTop: 5,
        },

        avatar: {
            width: 58,
            height: 58,
            borderRadius: 19,
            backgroundColor: isDarkMode ? '#312E81' : '#E6E9FF',
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 10,
        },

        avatarText: {
            color: isDarkMode ? '#C7D2FE' : '#4338CA',
            fontSize: 17,
            fontWeight: '800',
        },

        // Overview
        sectionTitle: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 19,
            fontWeight: '800',
            marginBottom: 16,
        },

        statsRow: {
            flexDirection: 'row',
            gap: 12,
            marginBottom: 32,
        },

        statCard: {
            flex: 1,
            minHeight: 155,
            padding: 17,
            borderRadius: 18,
            backgroundColor: isDarkMode ? '#4338CA' : '#4338CA',
            justifyContent: 'space-between',
        },

        statIcon: {
            fontSize: 34,
            color: '#FFFFFF',
        },

        statNumber: {
            fontSize: 32,
            fontWeight: '800',
            color: '#FFFFFF',
        },

        statLabel: {
            fontSize: 13,
            fontWeight: '600',
            color: '#FFFFFF',
        },

        departmentCard: {
            flex: 1,
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            minHeight: 155,
            padding: 20,
            borderRadius: 20,
            justifyContent: 'space-between',
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
            elevation: 3,
            shadowColor: '#000000',
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: isDarkMode ? 0 : 0.06,
            shadowRadius: 7,
        },

        departmentIcon: {
            fontSize: 25,
            color: isDarkMode ? '#A5B4FC' : '#4338CA',
        },

        departmentNumber: {
            fontSize: 34,
            fontWeight: '800',
            color: isDarkMode ? '#F9FAFB' : '#172033',
            marginTop: 12,
        },

        departmentLabel: {
            fontSize: 13,
            fontWeight: '600',
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            marginTop: 5,
        },

        // Quick Actions
        actionsContainer: {
            gap: 13,
            marginBottom: 32,
        },

        actionCard: {
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            borderRadius: 17,
            minHeight: 91,
            paddingHorizontal: 15,
            paddingVertical: 14,
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
            elevation: 1,
            shadowColor: '#000000',
            shadowOffset: {
                width: 0,
                height: 1,
            },
            shadowOpacity: isDarkMode ? 0 : 0.04,
            shadowRadius: 4,
        },

        actionIcon: {
            width: 54,
            height: 54,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
        },

        addIcon: {
            backgroundColor: isDarkMode ? '#312E81' : '#E8E9FF',
        },

        viewIcon: {
            backgroundColor: isDarkMode ? '#14532D' : '#DCFCE7',
        },

        actionIconText: {
            fontSize: 30,
            color: isDarkMode ? '#A5B4FC' : '#4338CA',
            fontWeight: '600',
        },

        actionInfo: {
            flex: 1,
            marginLeft: 15,
        },

        actionTitle: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 15,
            fontWeight: '800',
        },

        actionSubtitle: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 12,
            marginTop: 5,
        },

        arrow: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 27,
            marginLeft: 8,
        },

        // Recent Employees
        recentHeader: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 17,
        },

        recentSubtitle: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 12,
            marginTop: -9,
        },

        seeAll: {
            color: isDarkMode ? '#A5B4FC' : '#4338CA',
            fontSize: 13,
            fontWeight: '700',
        },

        employeeRow: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            minHeight: 88,
            paddingHorizontal: 14,
            paddingVertical: 13,
            borderRadius: 17,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
        },

        employeeAvatar: {
            width: 51,
            height: 51,
            borderRadius: 15,
            backgroundColor: isDarkMode ? '#312E81' : '#EEF0FF',
            alignItems: 'center',
            justifyContent: 'center',
        },

        employeeAvatarText: {
            color: isDarkMode ? '#C7D2FE' : '#4338CA',
            fontSize: 14,
            fontWeight: '800',
        },

        employeeInfo: {
            flex: 1,
            marginLeft: 14,
        },

        employeeName: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 14,
            fontWeight: '800',
        },

        employeeRole: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 12,
            marginTop: 5,
        },

        emptyCard: {
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            padding: 24,
            borderRadius: 16,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
        },

        emptyText: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 13,
        },

        pressed: {
            opacity: 0.75,
            transform: [{ scale: 0.985 }],
        },
    });

export default HomeScreen;
