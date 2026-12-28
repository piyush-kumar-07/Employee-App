
import React, { useState } from 'react';

import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Alert,
    ActivityIndicator,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

import { useAppDispatch } from '../../hooks/reduxHooks';
import { removeEmployee } from '../../features/employees/employeeThunks';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'EmployeeDetails'
>;

function EmployeeDetailsScreen({ route, navigation }: Props) {
    const { employee } = route.params;

    const dispatch = useAppDispatch();

    const [menuVisible, setMenuVisible] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const fullName = `${employee.firstName} ${employee.lastName}`;

    const initials =
        `${employee.firstName?.charAt(0) ?? ''}${employee.lastName?.charAt(0) ?? ''}`
            .toUpperCase();

    const department = employee.company?.department ?? 'Unassigned';
    const jobTitle = employee.company?.title ?? 'Employee';

    const handleEdit = () => {
        setMenuVisible(false);

        navigation.navigate('EditEmployee', {
            employee,
        });
    };

    const handleDelete = () => {
        setMenuVisible(false);

        Alert.alert(
            'Delete Employee',
            `Are you sure you want to delete ${fullName}?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setDeleting(true);

                            await dispatch(
                                removeEmployee(employee.id),
                            ).unwrap();

                            navigation.goBack();
                        } catch (error) {
                            console.log('Delete employee error:', error);

                            Alert.alert(
                                'Delete Failed',
                                typeof error === 'string'
                                    ? error
                                    : 'Unable to delete this employee. Please try again.',
                            );
                        } finally {
                            setDeleting(false);
                        }
                    },
                },
            ],
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Page Header */}
                <View style={styles.pageHeader}>
                    <View>
                        <Text style={styles.headerLabel}>
                            EMPLOYEE MANAGEMENT
                        </Text>

                        <Text style={styles.pageTitle}>
                            Employee Details
                        </Text>
                    </View>

                    <Pressable
                        style={({ pressed }) => [
                            styles.menuButton,
                            pressed && styles.menuButtonPressed,
                        ]}
                        onPress={() =>
                            setMenuVisible(current => !current)
                        }
                        disabled={deleting}
                        hitSlop={8}
                        accessibilityRole="button"
                        accessibilityLabel="Employee options"
                    >
                        <Text style={styles.menuButtonText}>⋮</Text>
                    </Pressable>
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.profileTop}>
                        <View style={styles.avatar}>
                            <Text style={styles.initials}>
                                {initials || '?'}
                            </Text>
                        </View>

                        <View style={styles.profileIdentity}>
                            <Text style={styles.name}>
                                {fullName}
                            </Text>

                            <Text style={styles.jobTitle}>
                                {jobTitle}
                            </Text>

                            <View style={styles.departmentBadge}>
                                <Text style={styles.departmentBadgeText}>
                                    {department}
                                </Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.profileDivider} />

                    <View style={styles.idContainer}>
                        <Text style={styles.idLabel}>
                            EMPLOYEE ID
                        </Text>

                        <Text style={styles.idValue}>
                            #{employee.id}
                        </Text>
                    </View>

                    {/* Actions */}
                    <View style={styles.actionRow}>
                        <Pressable
                            style={({ pressed }) => [
                                styles.editButton,
                                pressed && styles.editButtonPressed,
                            ]}
                            onPress={handleEdit}
                            disabled={deleting}
                            accessibilityRole="button"
                        >
                            <Text style={styles.editButtonText}>
                                Edit Employee
                            </Text>
                        </Pressable>

                        <Pressable
                            style={({ pressed }) => [
                                styles.deleteButton,
                                pressed && styles.deleteButtonPressed,
                            ]}
                            onPress={handleDelete}
                            disabled={deleting}
                            accessibilityRole="button"
                        >
                            {deleting ? (
                                <ActivityIndicator
                                    color="#DC2626"
                                    size="small"
                                />
                            ) : (
                                <Text style={styles.deleteButtonText}>
                                    Delete
                                </Text>
                            )}
                        </Pressable>
                    </View>
                </View>

                {/* Contact Information */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionIcon}>
                            <Text style={styles.sectionIconText}>
                                ✉
                            </Text>
                        </View>

                        <View style={styles.sectionHeaderText}>
                            <Text style={styles.sectionTitle}>
                                Contact Information
                            </Text>

                            <Text style={styles.sectionSubtitle}>
                                Employee contact details
                            </Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <View style={styles.infoIconBox}>
                            <Text style={styles.infoIcon}>✉</Text>
                        </View>

                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>
                                Email Address
                            </Text>

                            <Text style={styles.infoValue}>
                                {employee.email || 'Not provided'}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.infoDivider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoIconBox}>
                            <Text style={styles.infoIcon}>☎</Text>
                        </View>

                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>
                                Phone Number
                            </Text>

                            <Text style={styles.infoValue}>
                                {employee.phone || 'Not provided'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Work Information */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeader}>
                        <View style={[styles.sectionIcon, styles.workIcon]}>
                            <Text style={[styles.sectionIconText, styles.workIconText]}>
                                ▦
                            </Text>
                        </View>

                        <View style={styles.sectionHeaderText}>
                            <Text style={styles.sectionTitle}>
                                Work Information
                            </Text>

                            <Text style={styles.sectionSubtitle}>
                                Employee role and department
                            </Text>
                        </View>
                    </View>

                    <View style={styles.workInfoItem}>
                        <Text style={styles.infoLabel}>
                            Department
                        </Text>

                        <Text style={styles.infoValue}>
                            {department}
                        </Text>
                    </View>

                    <View style={styles.workInfoDivider} />

                    <View style={styles.workInfoItem}>
                        <Text style={styles.infoLabel}>
                            Job Title
                        </Text>

                        <Text style={styles.infoValue}>
                            {jobTitle}
                        </Text>
                    </View>

                    <View style={styles.workInfoDivider} />

                    <View style={styles.workInfoItem}>
                        <Text style={styles.infoLabel}>
                            Employee ID
                        </Text>

                        <Text style={styles.infoValue}>
                            #{employee.id}
                        </Text>
                    </View>
                </View>

                <Text style={styles.footerText}>
                    Employee Management System
                </Text>
            </ScrollView>

            {/* Menu Overlay */}
            {menuVisible && (
                <Pressable
                    style={styles.menuOverlay}
                    onPress={() => setMenuVisible(false)}
                >
                    <View style={styles.menuDropdown}>
                        <Pressable
                            style={({ pressed }) => [
                                styles.menuItem,
                                pressed && styles.menuItemPressed,
                            ]}
                            onPress={handleEdit}
                        >
                            <Text style={styles.menuItemText}>
                                Edit Employee
                            </Text>
                        </Pressable>

                        <View style={styles.menuDivider} />

                        <Pressable
                            style={({ pressed }) => [
                                styles.menuItem,
                                pressed && styles.menuItemPressed,
                            ]}
                            onPress={handleDelete}
                        >
                            <Text style={styles.menuDeleteText}>
                                Delete Employee
                            </Text>
                        </Pressable>
                    </View>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 14,
        paddingBottom: 35,
    },

    // Page Header
    pageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 23,
    },

    headerLabel: {
        color: '#64748B',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1.3,
        marginBottom: 6,
    },

    pageTitle: {
        color: '#172033',
        fontSize: 25,
        fontWeight: '800',
    },

    menuButton: {
        width: 43,
        height: 43,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E8ECF3',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },

    menuButtonPressed: {
        backgroundColor: '#EEF2FF',
    },

    menuButtonText: {
        color: '#172033',
        fontSize: 25,
        fontWeight: '700',
        lineHeight: 28,
    },

    // Profile
    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 19,
        borderWidth: 1,
        borderColor: '#E8ECF3',
        marginBottom: 18,
        elevation: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.04,
        shadowRadius: 6,
    },

    profileTop: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    avatar: {
        width: 78,
        height: 78,
        borderRadius: 24,
        backgroundColor: '#E6E9FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    initials: {
        fontSize: 25,
        fontWeight: '800',
        color: '#4338CA',
    },

    profileIdentity: {
        flex: 1,
        marginLeft: 15,
    },

    name: {
        fontSize: 19,
        fontWeight: '800',
        color: '#172033',
    },

    jobTitle: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 5,
    },

    departmentBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#EEF2FF',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 7,
        marginTop: 8,
    },

    departmentBadgeText: {
        color: '#4338CA',
        fontSize: 10,
        fontWeight: '700',
    },

    profileDivider: {
        height: 1,
        backgroundColor: '#EEF0F5',
        marginVertical: 18,
    },

    idContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 17,
    },

    idLabel: {
        color: '#94A3B8',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1,
    },

    idValue: {
        color: '#172033',
        fontSize: 14,
        fontWeight: '800',
    },

    // Actions
    actionRow: {
        flexDirection: 'row',
        gap: 11,
    },

    editButton: {
        flex: 1,
        backgroundColor: '#4338CA',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },

    editButtonPressed: {
        backgroundColor: '#3730A3',
    },

    editButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },

    deleteButton: {
        minWidth: 100,
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FECACA',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },

    deleteButtonPressed: {
        backgroundColor: '#FEE2E2',
    },

    deleteButtonText: {
        color: '#DC2626',
        fontSize: 13,
        fontWeight: '700',
    },

    // Information Cards
    sectionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 19,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E8ECF3',
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.04,
        shadowRadius: 6,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 19,
    },

    sectionHeaderText: {
        flex: 1,
    },

    sectionIcon: {
        width: 44,
        height: 44,
        borderRadius: 13,
        backgroundColor: '#EEF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    workIcon: {
        backgroundColor: '#DCFCE7',
    },

    sectionIconText: {
        fontSize: 19,
        color: '#4338CA',
        fontWeight: '700',
    },

    workIconText: {
        color: '#15803D',
    },

    sectionTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#172033',
    },

    sectionSubtitle: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 4,
    },

    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },

    infoIconBox: {
        width: 37,
        height: 37,
        borderRadius: 11,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    infoIcon: {
        fontSize: 16,
        color: '#64748B',
    },

    infoContent: {
        flex: 1,
    },

    infoLabel: {
        color: '#94A3B8',
        fontSize: 11,
        marginBottom: 5,
    },

    infoValue: {
        color: '#172033',
        fontSize: 14,
        fontWeight: '600',
    },

    infoDivider: {
        height: 1,
        backgroundColor: '#EEF0F5',
        marginVertical: 10,
    },

    workInfoItem: {
        paddingVertical: 10,
    },

    workInfoDivider: {
        height: 1,
        backgroundColor: '#EEF0F5',
    },

    footerText: {
        color: '#94A3B8',
        fontSize: 10,
        textAlign: 'center',
        marginTop: 9,
    },

    // Menu
    menuOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 15,
    },

    menuDropdown: {
        position: 'absolute',
        top: 66,
        right: 20,
        width: 175,
        backgroundColor: '#FFFFFF',
        borderRadius: 13,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 8,
        shadowColor: '#000000',
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },
    },

    menuItem: {
        paddingHorizontal: 15,
        paddingVertical: 15,
    },

    menuItemPressed: {
        backgroundColor: '#F8FAFC',
    },

    menuItemText: {
        color: '#172033',
        fontSize: 13,
        fontWeight: '600',
    },

    menuDeleteText: {
        color: '#DC2626',
        fontSize: 13,
        fontWeight: '600',
    },

    menuDivider: {
        height: 1,
        backgroundColor: '#EEF0F5',
    },
});

export default EmployeeDetailsScreen;
