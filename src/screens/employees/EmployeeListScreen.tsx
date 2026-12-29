
import React, { useMemo, useState } from 'react';

import {
    ActivityIndicator,
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import type { EmployeeListScreenProps } from '../../navigation/AppNavigator';

import {
    useAppDispatch,
    useAppSelector,
} from '../../hooks/reduxHooks';

import { fetchEmployees } from '../../features/employees/employeeThunks';

import type { Employee } from '../../types/employee';

type Props = EmployeeListScreenProps;

function EmployeeListScreen({ navigation }: Props) {
    const dispatch = useAppDispatch();

    const employees = useAppSelector(
        state => state.employees.employees,
    );

    const loading = useAppSelector(
        state => state.employees.loading,
    );

    const error = useAppSelector(
        state => state.employees.error,
    );

    const isDarkMode = useAppSelector(
        state => state.theme.isDarkMode,
    );

    const styles = getStyles(isDarkMode);

    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('All');

    // Unique departments
    const departments = useMemo(() => {
        const uniqueDepartments = employees
            .map(employee => employee.company?.department?.trim())
            .filter((department): department is string =>
                Boolean(department),
            );

        return ['All', ...Array.from(new Set(uniqueDepartments))];
    }, [employees]);

    // Statistics
    const totalEmployees = employees.length;
    const totalDepartments = departments.length - 1;

    // Filter employees
    const filteredEmployees = useMemo(() => {
        const query = search.trim().toLowerCase();

        return employees.filter((employee: Employee) => {
            const fullName =
                `${employee.firstName ?? ''} ${employee.lastName ?? ''}`
                    .toLowerCase();

            const email = (employee.email ?? '').toLowerCase();

            const department =
                (employee.company?.department ?? '').toLowerCase().trim();

            const matchesSearch =
                fullName.includes(query) ||
                email.includes(query) ||
                department.includes(query);

            const matchesDepartment =
                selectedDepartment === 'All' ||
                department === selectedDepartment.toLowerCase();

            return matchesSearch && matchesDepartment;
        });
    }, [employees, search, selectedDepartment]);

    // Pull to refresh
    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await dispatch(fetchEmployees()).unwrap();
        } catch (err) {
            console.log('Employee refresh failed:', err);
        } finally {
            setRefreshing(false);
        }
    };

    // Retry API request
    const handleRetry = () => {
        dispatch(fetchEmployees());
    };

    // Loading screen
    if (loading && employees.length === 0) {
        return (
            <View style={styles.center}>
                <ActivityIndicator
                    size="large"
                    color={isDarkMode ? '#A5B4FC' : '#4338CA'}
                />

                <Text style={styles.stateText}>
                    Loading employees...
                </Text>
            </View>
        );
    }

    // Error screen
    if (error && employees.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorTitle}>
                    Something went wrong
                </Text>

                <Text style={styles.stateText}>
                    {error}
                </Text>

                <Pressable
                    style={styles.retryButton}
                    onPress={handleRetry}
                >
                    <Text style={styles.retryText}>
                        Try Again
                    </Text>
                </Pressable>
            </View>
        );
    }

    // Employee card
    const renderEmployee = ({ item }: { item: Employee }) => {
        const initials =
            `${item.firstName?.charAt(0) ?? ''}${item.lastName?.charAt(0) ?? ''}`
                .toUpperCase();

        return (
            <Pressable
                style={({ pressed }) => [
                    styles.employeeCard,
                    pressed && styles.cardPressed,
                ]}
                onPress={() =>
                    navigation.navigate('EmployeeDetails', {
                        employee: item,
                    })
                }
                onLongPress={() =>
                    navigation.navigate('EditEmployee', {
                        employee: item,
                    })
                }
                delayLongPress={500}
                accessibilityRole="button"
            >
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {initials || '?'}
                    </Text>
                </View>

                <View style={styles.employeeInfo}>
                    <Text style={styles.employeeName} numberOfLines={1}>
                        {item.firstName} {item.lastName}
                    </Text>

                    <Text style={styles.jobTitle} numberOfLines={1}>
                        {item.company?.title ?? 'Employee'}
                    </Text>

                    <Text style={styles.employeeEmail} numberOfLines={1}>
                        {item.email}
                    </Text>

                    <View style={styles.departmentBadge}>
                        <Text style={styles.departmentText}>
                            {item.company?.department ?? 'Unassigned'}
                        </Text>
                    </View>
                </View>

                <Text style={styles.chevron}>›</Text>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={filteredEmployees}
                keyExtractor={item => String(item.id)}
                renderItem={renderEmployee}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="handled"

                ListHeaderComponent={
                    <View>
                        {/* Header */}
                        <View style={styles.topHeader}>
                            <View style={styles.headerContent}>
                                <Text style={styles.welcomeText}>
                                    EMPLOYEE MANAGEMENT
                                </Text>

                                <Text style={styles.heading}>
                                    Employees
                                </Text>

                                <Text style={styles.subtitle}>
                                    Manage your workforce in one place.
                                </Text>
                            </View>

                            <View style={styles.profileAvatar}>
                                <Text style={styles.profileInitial}>
                                    HR
                                </Text>
                            </View>
                        </View>

                        {/* Statistics */}
                        <Text style={styles.overviewTitle}>
                            Overview
                        </Text>

                        <View style={styles.statsContainer}>
                            <View style={[styles.statCard, styles.primaryStat]}>
                                <Text style={styles.statIcon}>♙</Text>

                                <Text style={styles.primaryStatValue}>
                                    {totalEmployees}
                                </Text>

                                <Text style={styles.statLabel}>
                                    Employees
                                </Text>
                            </View>

                            <View style={[styles.statCard, styles.secondaryStat]}>
                                <Text style={styles.departmentIcon}>▦</Text>

                                <Text style={styles.secondaryStatValue}>
                                    {totalDepartments}
                                </Text>

                                <Text style={styles.secondaryStatLabel}>
                                    Departments
                                </Text>
                            </View>
                        </View>

                        {/* Employee section */}
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>
                                    Employee Directory
                                </Text>

                                <Text style={styles.sectionSubtitle}>
                                    {filteredEmployees.length} employees found
                                </Text>
                            </View>

                            <Pressable
                                style={({ pressed }) => [
                                    styles.addButton,
                                    pressed && styles.buttonPressed,
                                ]}
                                onPress={() =>
                                    navigation.navigate('AddEmployee')
                                }
                                accessibilityRole="button"
                            >
                                <Text style={styles.addButtonText}>
                                    + Add
                                </Text>
                            </Pressable>
                        </View>

                        {/* Search */}
                        <View style={styles.searchBox}>
                            <Text style={styles.searchIcon}>⌕</Text>

                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search employees..."
                                placeholderTextColor={
                                    isDarkMode ? '#6B7280' : '#94A3B8'
                                }
                                value={search}
                                onChangeText={setSearch}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />

                            {search.length > 0 && (
                                <Pressable
                                    onPress={() => setSearch('')}
                                    style={styles.clearButton}
                                    accessibilityLabel="Clear search"
                                >
                                    <Text style={styles.clearText}>×</Text>
                                </Pressable>
                            )}
                        </View>

                        {/* Department filters */}
                        <View style={styles.filterHeader}>
                            <Text style={styles.filterHeading}>
                                Filter by department
                            </Text>

                            <Text style={styles.filterCount}>
                                {departments.length - 1} available
                            </Text>
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.filterContainer}
                        >
                            {departments.map(department => {
                                const selected =
                                    selectedDepartment === department;

                                return (
                                    <Pressable
                                        key={department}
                                        style={[
                                            styles.filterChip,
                                            selected && styles.selectedChip,
                                        ]}
                                        onPress={() =>
                                            setSelectedDepartment(department)
                                        }
                                        accessibilityRole="button"
                                        accessibilityState={{ selected }}
                                    >
                                        <Text
                                            style={[
                                                styles.filterText,
                                                selected && styles.selectedFilterText,
                                            ]}
                                        >
                                            {department}
                                        </Text>
                                    </Pressable>
                                );
                            })}
                        </ScrollView>

                        {/* Results heading */}
                        <View style={styles.listHeading}>
                            <Text style={styles.listTitle}>
                                All Employees
                            </Text>

                            <Text style={styles.listCount}>
                                {filteredEmployees.length} results
                            </Text>
                        </View>
                    </View>
                }

                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyIcon}>⌕</Text>

                        <Text style={styles.emptyTitle}>
                            No employees found
                        </Text>

                        <Text style={styles.emptySubtitle}>
                            Try another search or department filter.
                        </Text>

                        {(search.length > 0 ||
                            selectedDepartment !== 'All') && (
                                <Pressable
                                    style={styles.resetButton}
                                    onPress={() => {
                                        setSearch('');
                                        setSelectedDepartment('All');
                                    }}
                                >
                                    <Text style={styles.resetButtonText}>
                                        Clear Filters
                                    </Text>
                                </Pressable>
                            )}
                    </View>
                }
            />
        </View>
    );
}

const getStyles = (isDarkMode: boolean) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: isDarkMode ? '#111827' : '#F5F7FB',
        },

        listContent: {
            paddingHorizontal: 20,
            paddingTop: 12,
            paddingBottom: 30,
            flexGrow: 1,
        },

        // Header
        topHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 29,
        },

        headerContent: {
            flex: 1,
        },

        welcomeText: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 11,
            fontWeight: '800',
            letterSpacing: 1.3,
            marginBottom: 7,
        },

        heading: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 30,
            fontWeight: '800',
            letterSpacing: -0.6,
        },

        subtitle: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 13,
            marginTop: 5,
        },

        profileAvatar: {
            width: 58,
            height: 58,
            borderRadius: 19,
            backgroundColor: isDarkMode ? '#312E81' : '#E6E9FF',
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 10,
        },

        profileInitial: {
            color: isDarkMode ? '#C7D2FE' : '#4338CA',
            fontSize: 17,
            fontWeight: '800',
        },

        // Statistics
        overviewTitle: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 19,
            fontWeight: '800',
            marginBottom: 15,
        },

        statsContainer: {
            flexDirection: 'row',
            gap: 13,
            marginBottom: 32,
        },

        statCard: {
            flex: 1,
            minHeight: 120,
            borderRadius: 19,
            padding: 17,
            justifyContent: 'space-between',
        },

        primaryStat: {
            backgroundColor: '#4338CA',
        },

        secondaryStat: {
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
            elevation: isDarkMode ? 0 : 2,
            shadowColor: '#000000',
            shadowOffset: {
                width: 0,
                height: 2,
            },
            shadowOpacity: isDarkMode ? 0 : 0.05,
            shadowRadius: 5,
        },

        statIcon: {
            fontSize: 24,
            color: '#FFFFFF',
        },

        departmentIcon: {
            fontSize: 24,
            color: isDarkMode ? '#A5B4FC' : '#4338CA',
        },

        primaryStatValue: {
            fontSize: 32,
            fontWeight: '800',
            color: '#FFFFFF',
        },

        secondaryStatValue: {
            fontSize: 32,
            fontWeight: '800',
            color: isDarkMode ? '#F9FAFB' : '#172033',
        },

        statLabel: {
            fontSize: 13,
            fontWeight: '600',
            color: '#FFFFFF',
        },

        secondaryStatLabel: {
            fontSize: 13,
            fontWeight: '600',
            color: isDarkMode ? '#9CA3AF' : '#64748B',
        },

        // Employee section
        sectionHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
        },

        sectionTitle: {
            fontSize: 20,
            fontWeight: '800',
            color: isDarkMode ? '#F9FAFB' : '#172033',
        },

        sectionSubtitle: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 12,
            marginTop: 5,
        },

        addButton: {
            backgroundColor: '#4338CA',
            paddingHorizontal: 17,
            paddingVertical: 11,
            borderRadius: 12,
        },

        addButtonText: {
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: 13,
        },

        buttonPressed: {
            opacity: 0.8,
            transform: [{ scale: 0.97 }],
        },

        // Search
        searchBox: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            borderRadius: 15,
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
            paddingHorizontal: 15,
            marginBottom: 22,
            minHeight: 54,
        },

        searchIcon: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 25,
            marginRight: 10,
        },

        searchInput: {
            flex: 1,
            minHeight: 52,
            fontSize: 14,
            color: isDarkMode ? '#F9FAFB' : '#172033',
        },

        clearButton: {
            width: 26,
            height: 26,
            borderRadius: 13,
            backgroundColor: isDarkMode ? '#374151' : '#EEF0F5',
            alignItems: 'center',
            justifyContent: 'center',
        },

        clearText: {
            color: isDarkMode ? '#E5E7EB' : '#475569',
            fontSize: 19,
            fontWeight: '700',
            lineHeight: 22,
        },

        // Filters
        filterHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
        },

        filterHeading: {
            fontSize: 13,
            fontWeight: '700',
            color: isDarkMode ? '#D1D5DB' : '#475569',
        },

        filterCount: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 11,
        },

        filterContainer: {
            gap: 9,
            paddingBottom: 24,
        },

        filterChip: {
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: 22,
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E2E8F0',
        },

        selectedChip: {
            backgroundColor: '#4338CA',
            borderColor: '#4338CA',
        },

        filterText: {
            color: isDarkMode ? '#D1D5DB' : '#64748B',
            fontSize: 12,
            fontWeight: '600',
        },

        selectedFilterText: {
            color: '#FFFFFF',
        },

        // List heading
        listHeading: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 15,
        },

        listTitle: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 17,
            fontWeight: '800',
        },

        listCount: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 12,
            fontWeight: '600',
        },

        // Employee card
        employeeCard: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
            borderRadius: 17,
            padding: 14,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: isDarkMode ? '#374151' : '#E8ECF3',
            elevation: isDarkMode ? 0 : 1,
            shadowColor: '#000000',
            shadowOffset: {
                width: 0,
                height: 1,
            },
            shadowOpacity: isDarkMode ? 0 : 0.04,
            shadowRadius: 4,
        },

        cardPressed: {
            opacity: 0.75,
            transform: [{ scale: 0.985 }],
        },

        avatar: {
            width: 51,
            height: 51,
            borderRadius: 16,
            backgroundColor: isDarkMode ? '#312E81' : '#EEF0FF',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 13,
        },

        avatarText: {
            color: isDarkMode ? '#C7D2FE' : '#4338CA',
            fontSize: 15,
            fontWeight: '800',
        },

        employeeInfo: {
            flex: 1,
        },

        employeeName: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 14,
            fontWeight: '800',
        },

        jobTitle: {
            color: isDarkMode ? '#D1D5DB' : '#64748B',
            fontSize: 11,
            marginTop: 4,
        },

        employeeEmail: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 11,
            marginTop: 4,
        },

        departmentBadge: {
            alignSelf: 'flex-start',
            backgroundColor: isDarkMode ? '#312E81' : '#EEF2FF',
            borderRadius: 7,
            paddingHorizontal: 9,
            paddingVertical: 5,
            marginTop: 8,
        },

        departmentText: {
            color: isDarkMode ? '#C7D2FE' : '#4338CA',
            fontSize: 10,
            fontWeight: '700',
        },

        chevron: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 26,
            marginLeft: 8,
        },

        // Loading and error states
        center: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24,
            backgroundColor: isDarkMode ? '#111827' : '#F5F7FB',
        },

        stateText: {
            color: isDarkMode ? '#9CA3AF' : '#64748B',
            fontSize: 13,
            marginTop: 12,
            textAlign: 'center',
        },

        errorTitle: {
            color: isDarkMode ? '#FCA5A5' : '#DC2626',
            fontSize: 18,
            fontWeight: '800',
        },

        retryButton: {
            marginTop: 18,
            backgroundColor: '#4338CA',
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 11,
        },

        retryText: {
            color: '#FFFFFF',
            fontWeight: '700',
        },

        // Empty state
        emptyContainer: {
            alignItems: 'center',
            paddingVertical: 35,
            paddingHorizontal: 20,
        },

        emptyIcon: {
            color: isDarkMode ? '#A5B4FC' : '#A5B4FC',
            fontSize: 42,
            marginBottom: 10,
        },

        emptyTitle: {
            color: isDarkMode ? '#F9FAFB' : '#172033',
            fontSize: 16,
            fontWeight: '800',
        },

        emptySubtitle: {
            color: isDarkMode ? '#9CA3AF' : '#94A3B8',
            fontSize: 12,
            marginTop: 7,
            textAlign: 'center',
        },

        resetButton: {
            backgroundColor: isDarkMode ? '#312E81' : '#EEF2FF',
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: 9,
            marginTop: 16,
        },

        resetButtonText: {
            color: isDarkMode ? '#C7D2FE' : '#4338CA',
            fontSize: 12,
            fontWeight: '700',
        },
    });

export default EmployeeListScreen;
