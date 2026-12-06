
import React, { useEffect, useMemo, useState } from 'react';

import {
    ActivityIndicator,
    BackHandler,
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

import {
    useAppDispatch,
    useAppSelector,
} from '../../hooks/reduxHooks';

import { fetchEmployees } from '../../features/employees/employeeThunks';

import type { Employee } from '../../types/employee';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'EmployeeList'
>;

function EmployeeListScreen({ navigation }: Props) {
    const dispatch = useAppDispatch();

    // Redux state
    const employees = useAppSelector(
        state => state.employees.employees,
    );

    const loading = useAppSelector(
        state => state.employees.loading,
    );

    const error = useAppSelector(
        state => state.employees.error,
    );

    // Local UI state
    const [refreshing, setRefreshing] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('All');
    useEffect(() => {
        const handleBackPress = () => {
            if (search.length > 0) {
                setSearch('');
                return true;
            }

            if (selectedDepartment !== 'All') {
                setSelectedDepartment('All');
                return true;
            }

            return false;
        };

        const subscription = BackHandler.addEventListener(
            'hardwareBackPress',
            handleBackPress,
        );

        return () => subscription.remove();
    }, [search, selectedDepartment]);

    // Fetch employees
    useEffect(() => {
        if (employees.length === 0) {
            dispatch(fetchEmployees());
        }
    }, [dispatch, employees.length]);

    // Unique departments
    const departments = useMemo(() => {
        const uniqueDepartments = employees
            .map(employee => employee.company?.department?.trim())
            .filter((department): department is string =>
                Boolean(department),
            );

        return ['All', ...Array.from(new Set(uniqueDepartments))];
    }, [employees]);

    // Dashboard statistics
    const totalEmployees = employees.length;
    const totalDepartments = departments.length - 1;

    // Filter employees
    const filteredEmployees = useMemo(() => {
        const query = search.trim().toLowerCase();

        return employees.filter((employee: Employee) => {
            const fullName =
                `${employee.firstName ?? ''} ${employee.lastName ?? ''}`.toLowerCase();

            const email = (employee.email ?? '').toLowerCase();

            const department =
                (employee.company?.department ?? '').toLowerCase();

            const matchesSearch =
                fullName.includes(query) ||
                email.includes(query) ||
                department.includes(query);

            const matchesDepartment =
                selectedDepartment === 'All' ||
                employee.company?.department === selectedDepartment;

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
                <ActivityIndicator size="large" color="#4F46E5" />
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
            `${item.firstName?.charAt(0) ?? ''}${item.lastName?.charAt(0) ?? ''}`.toUpperCase();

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
            >
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {initials || '?'}
                    </Text>
                </View>

                <View style={styles.employeeInfo}>
                    <Text style={styles.employeeName}>
                        {item.firstName} {item.lastName}
                    </Text>

                    <Text style={styles.jobTitle}>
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

                ListHeaderComponent={
                    <View>
                        {/* Dashboard header */}
                        <View style={styles.topHeader}>
                            <View>
                                <Text style={styles.welcomeText}>
                                    EMPLOYEE MANAGEMENT
                                </Text>

                                <Text style={styles.heading}>
                                    Dashboard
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
                        <View style={styles.statsContainer}>
                            <View style={[styles.statCard, styles.primaryStat]}>
                                <Text style={styles.statLabel}>
                                    Total Employees
                                </Text>

                                <Text style={styles.primaryStatValue}>
                                    {totalEmployees}
                                </Text>

                                <Text style={styles.statDescription}>
                                    Registered employees
                                </Text>
                            </View>

                            <View style={[styles.statCard, styles.secondaryStat]}>
                                <Text style={styles.statLabel}>
                                    Departments
                                </Text>

                                <Text style={styles.secondaryStatValue}>
                                    {totalDepartments}
                                </Text>

                                <Text style={styles.statDescription}>
                                    Active departments in directory
                                </Text>
                            </View>
                        </View>

                        {/* Employee section */}
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>
                                    Employees
                                </Text>

                                <Text style={styles.sectionSubtitle}>
                                    {filteredEmployees.length} employees found
                                </Text>
                            </View>

                            <Pressable
                                style={styles.addButton}
                                onPress={() =>
                                    navigation.navigate('AddEmployee')
                                }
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
                                placeholderTextColor="#94A3B8"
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
                        <Text style={styles.filterHeading}>
                            Filter by department
                        </Text>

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

                        {/* List heading */}
                        <View style={styles.listHeading}>
                            <Text style={styles.listTitle}>
                                Employee Directory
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },

    listContent: {
        paddingHorizontal: 18,
        paddingTop: 20,
        paddingBottom: 30,
        flexGrow: 1,
    },

    topHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },

    welcomeText: {
        color: '#64748B',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 1.4,
        marginBottom: 7,
    },

    heading: {
        color: '#172033',
        fontSize: 29,
        fontWeight: '800',
    },

    subtitle: {
        color: '#64748B',
        fontSize: 13,
        marginTop: 5,
    },

    profileAvatar: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#E0E7FF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#C7D2FE',
    },

    profileInitial: {
        color: '#4338CA',
        fontSize: 15,
        fontWeight: '800',
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 30,
    },

    statCard: {
        flex: 1,
        minHeight: 125,
        borderRadius: 18,
        padding: 16,
        justifyContent: 'space-between',
    },

    primaryStat: {
        backgroundColor: '#4338CA',
    },

    secondaryStat: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },

    statLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
    },

    primaryStatValue: {
        fontSize: 31,
        fontWeight: '800',
        color: '#FFFFFF',
    },

    secondaryStatValue: {
        fontSize: 31,
        fontWeight: '800',
        color: '#172033',
    },

    statDescription: {
        fontSize: 10,
        color: '#94A3B8',
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },

    sectionTitle: {
        fontSize: 21,
        fontWeight: '800',
        color: '#172033',
    },

    sectionSubtitle: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 4,
    },

    addButton: {
        backgroundColor: '#4338CA',
        paddingHorizontal: 17,
        paddingVertical: 11,
        borderRadius: 11,
    },

    addButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 13,
    },

    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        paddingHorizontal: 14,
        marginBottom: 21,
    },

    searchIcon: {
        color: '#64748B',
        fontSize: 24,
        marginRight: 10,
    },

    searchInput: {
        flex: 1,
        minHeight: 50,
        fontSize: 14,
        color: '#172033',
    },

    clearButton: {
        width: 25,
        height: 25,
        borderRadius: 13,
        backgroundColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
    },

    clearText: {
        color: '#475569',
        fontSize: 19,
        fontWeight: '700',
        lineHeight: 22,
    },

    filterHeading: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
        marginBottom: 11,
    },

    filterContainer: {
        gap: 9,
        paddingBottom: 22,
    },

    filterChip: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
        paddingVertical: 9,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },

    selectedChip: {
        backgroundColor: '#4338CA',
        borderColor: '#4338CA',
    },

    filterText: {
        color: '#64748B',
        fontSize: 12,
        fontWeight: '600',
    },

    selectedFilterText: {
        color: '#FFFFFF',
    },

    listHeading: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },

    listTitle: {
        color: '#172033',
        fontSize: 16,
        fontWeight: '800',
    },

    listCount: {
        color: '#94A3B8',
        fontSize: 11,
        fontWeight: '600',
    },

    employeeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 14,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E8ECF3',
    },

    cardPressed: {
        opacity: 0.75,
    },

    avatar: {
        width: 50,
        height: 50,
        borderRadius: 16,
        backgroundColor: '#E0E7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    avatarText: {
        color: '#4338CA',
        fontSize: 16,
        fontWeight: '800',
    },

    employeeInfo: {
        flex: 1,
    },

    employeeName: {
        color: '#172033',
        fontSize: 14,
        fontWeight: '800',
    },

    jobTitle: {
        color: '#64748B',
        fontSize: 11,
        marginTop: 4,
    },

    employeeEmail: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 4,
    },

    departmentBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#EEF2FF',
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginTop: 7,
    },

    departmentText: {
        color: '#4338CA',
        fontSize: 10,
        fontWeight: '700',
    },

    chevron: {
        color: '#94A3B8',
        fontSize: 25,
        marginLeft: 8,
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F5F7FB',
    },

    stateText: {
        color: '#64748B',
        fontSize: 13,
        marginTop: 12,
        textAlign: 'center',
    },

    errorTitle: {
        color: '#DC2626',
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

    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 35,
        paddingHorizontal: 20,
    },

    emptyIcon: {
        color: '#A5B4FC',
        fontSize: 42,
        marginBottom: 10,
    },

    emptyTitle: {
        color: '#172033',
        fontSize: 16,
        fontWeight: '800',
    },

    emptySubtitle: {
        color: '#94A3B8',
        fontSize: 12,
        marginTop: 7,
        textAlign: 'center',
    },

    resetButton: {
        backgroundColor: '#EEF2FF',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 9,
        marginTop: 16,
    },

    resetButtonText: {
        color: '#4338CA',
        fontSize: 12,
        fontWeight: '700',
    },
});

export default EmployeeListScreen;
