
import React, { useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
} from 'react-native';

import { useAppSelector } from '../hooks/reduxHooks';

function DepartmentsScreen() {
    const employees = useAppSelector(
        state => state.employees.employees,
    );

    const isDarkMode = useAppSelector(
        state => state.theme.isDarkMode,
    );

    const departments = useMemo(() => {
        const departmentMap: Record<string, number> = {};

        employees.forEach(employee => {
            const department =
                employee.company.department || 'Unassigned';

            departmentMap[department] =
                (departmentMap[department] || 0) + 1;
        });

        return Object.entries(departmentMap).map(
            ([name, count]) => ({ name, count }),
        );
    }, [employees]);

    const colors = {
        background: isDarkMode ? '#111827' : '#F5F7FB',
        card: isDarkMode ? '#1F2937' : '#FFFFFF',
        title: isDarkMode ? '#F9FAFB' : '#172033',
        subtitle: isDarkMode ? '#9CA3AF' : '#64748B',
        border: isDarkMode ? '#374151' : '#E8ECF3',
        iconBackground: isDarkMode ? '#312E81' : '#EEF2FF',
        primary: isDarkMode ? '#A5B4FC' : '#4338CA',
    };

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: colors.background }}
            contentContainerStyle={styles.content}
        >
            <Text style={[styles.heading, { color: colors.title }]}>
                Departments
            </Text>

            <Text style={[styles.subtitle, { color: colors.subtitle }]}>
                Overview of employee departments
            </Text>

            <View style={[
                styles.summaryCard,
                { backgroundColor: colors.primary },
            ]}>
                <Text style={styles.summaryLabel}>
                    Total Departments
                </Text>

                <Text style={styles.summaryCount}>
                    {departments.length}
                </Text>

                <Text style={styles.summaryEmployees}>
                    {employees.length} employees
                </Text>
            </View>

            {departments.length === 0 ? (
                <View style={[
                    styles.emptyCard,
                    { backgroundColor: colors.card },
                ]}>
                    <Text style={[styles.emptyText, { color: colors.subtitle }]}>
                        No departments available yet.
                    </Text>
                </View>
            ) : (
                departments.map((department, index) => (
                    <View
                        key={department.name}
                        style={[
                            styles.departmentCard,
                            {
                                backgroundColor: colors.card,
                                borderColor: colors.border,
                            },
                        ]}
                    >
                        <View style={[
                            styles.departmentIcon,
                            { backgroundColor: colors.iconBackground },
                        ]}>
                            <Text style={styles.iconText}>🏢</Text>
                        </View>

                        <View style={styles.departmentInfo}>
                            <Text style={[
                                styles.departmentName,
                                { color: colors.title },
                            ]}>
                                {department.name}
                            </Text>

                            <Text style={[
                                styles.employeeCount,
                                { color: colors.subtitle },
                            ]}>
                                {department.count}{' '}
                                {department.count === 1 ? 'Employee' : 'Employees'}
                            </Text>
                        </View>

                        <Text style={[
                            styles.number,
                            { color: colors.primary },
                        ]}>
                            {String(index + 1).padStart(2, '0')}
                        </Text>
                    </View>
                ))
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    content: {
        padding: 20,
        paddingBottom: 30,
    },
    heading: {
        fontSize: 26,
        fontWeight: '900',
    },
    subtitle: {
        fontSize: 13,
        marginTop: 6,
        marginBottom: 22,
    },
    summaryCard: {
        borderRadius: 18,
        padding: 20,
        marginBottom: 24,
    },
    summaryLabel: {
        color: '#E0E7FF',
        fontSize: 13,
        fontWeight: '600',
    },
    summaryCount: {
        color: '#FFFFFF',
        fontSize: 36,
        fontWeight: '900',
        marginTop: 8,
    },
    summaryEmployees: {
        color: '#E0E7FF',
        fontSize: 12,
        marginTop: 4,
    },
    departmentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 12,
    },
    departmentIcon: {
        width: 46,
        height: 46,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconText: {
        fontSize: 20,
    },
    departmentInfo: {
        flex: 1,
        marginLeft: 13,
    },
    departmentName: {
        fontSize: 15,
        fontWeight: '800',
    },
    employeeCount: {
        fontSize: 12,
        marginTop: 5,
    },
    number: {
        fontSize: 14,
        fontWeight: '800',
    },
    emptyCard: {
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 13,
    },
});

export default DepartmentsScreen;
