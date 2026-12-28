import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Alert,
    ActivityIndicator,
    Platform,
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
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.profileTop}>
                        <View style={styles.avatar}>
                            <Text style={styles.initials}>
                                {initials || '?'}
                            </Text>
                        </View>

                        <View style={styles.profileIdentity}>
                            <Text style={styles.name} numberOfLines={1}>
                                {fullName}
                            </Text>

                            <Text style={styles.jobTitle} numberOfLines={1}>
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
                        <Text style={styles.idLabel}>EMPLOYEE ID</Text>
                        <Text style={styles.idValue}>#{employee.id}</Text>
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
                            <Text style={styles.sectionIconText}>✉</Text>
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
                        <Text style={styles.infoIcon}>✉</Text>

                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Email Address</Text>
                            <Text style={styles.infoValue} numberOfLines={1}>
                                {employee.email || 'Not provided'}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.infoDivider} />

                    <View style={styles.infoRow}>
                        <Text style={styles.infoIcon}>☎</Text>

                        <View style={styles.infoContent}>
                            <Text style={styles.infoLabel}>Phone Number</Text>
                            <Text style={styles.infoValue} numberOfLines={1}>
                                {employee.phone || 'Not provided'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Work Information */}
                <View style={styles.sectionCard}>
                    <View style={styles.sectionHeader}>
                        <View style={[styles.sectionIcon, styles.workIcon]}>
                            <Text
                                style={[
                                    styles.sectionIconText,
                                    styles.workIconText,
                                ]}
                            >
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

                    <View style={styles.workInfoRow}>
                        <View style={styles.workInfoItem}>
                            <Text style={styles.infoLabel}>Department</Text>
                            <Text style={styles.infoValue} numberOfLines={1}>
                                {department}
                            </Text>
                        </View>

                        <View style={styles.workInfoItem}>
                            <Text style={styles.infoLabel}>Job Title</Text>
                            <Text style={styles.infoValue} numberOfLines={1}>
                                {jobTitle}
                            </Text>
                        </View>

                        <View
                            style={[
                                styles.workInfoItem,
                                styles.workInfoItemLast,
                            ]}
                        >
                            <Text style={styles.infoLabel}>Employee ID</Text>
                            <Text style={styles.infoValue}>
                                #{employee.id}
                            </Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.footerText}>
                    Employee Management System
                </Text>
            </ScrollView>

            {/* Three-dot menu */}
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

            <Pressable
                style={({ pressed }) => [
                    styles.menuButton,
                    pressed && styles.menuButtonPressed,
                ]}
                onPress={() => setMenuVisible(current => !current)}
                disabled={deleting}
                hitSlop={8}
            >
                <Text style={styles.menuButtonText}>⋮</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },

    scrollContent: {
        padding: 18,
        paddingBottom: 40,
    },

    // Profile
    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E8ECF3',
        marginBottom: 18,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
    },

    profileTop: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    avatar: {
        width: 76,
        height: 76,
        borderRadius: 24,
        backgroundColor: '#E0E7FF',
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
        marginVertical: 17,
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

    // Action buttons
    actionRow: {
        flexDirection: 'row',
        gap: 10,
    },

    editButton: {
        flex: 1,
        backgroundColor: '#4338CA',
        paddingVertical: 13,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
    },

    editButtonPressed: {
        backgroundColor: '#3730A3',
    },

    editButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },

    deleteButton: {
        minWidth: 95,
        backgroundColor: '#FEF2F2',
        borderWidth: 1,
        borderColor: '#FECACA',
        paddingVertical: 13,
        borderRadius: 11,
        alignItems: 'center',
        justifyContent: 'center',
    },

    deleteButtonPressed: {
        backgroundColor: '#FEE2E2',
    },

    deleteButtonText: {
        color: '#DC2626',
        fontSize: 12,
        fontWeight: '700',
    },

    // Information cards
    sectionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E8ECF3',
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 18,
    },

    sectionHeaderText: {
        flex: 1,
    },

    sectionIcon: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: '#EEF2FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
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

    infoIcon: {
        fontSize: 17,
        color: '#64748B',
        width: 35,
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

    workInfoRow: {
        gap: 17,
    },

    workInfoItem: {
        paddingBottom: 13,
        borderBottomWidth: 1,
        borderBottomColor: '#EEF0F5',
    },

    workInfoItemLast: {
        paddingBottom: 0,
        borderBottomWidth: 0,
    },

    footerText: {
        color: '#94A3B8',
        fontSize: 10,
        textAlign: 'center',
        marginTop: 8,
    },

    // Menu
    menuButton: {
        position: 'absolute',
        top: 12,
        right: 20,
        width: 39,
        height: 39,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },

    menuButtonPressed: {
        backgroundColor: '#F1F5F9',
    },

    menuButtonText: {
        color: '#172033',
        fontSize: 25,
        lineHeight: 28,
        fontWeight: '700',
        marginTop: Platform.OS === 'ios' ? -2 : 0,
    },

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
        top: 57,
        right: 20,
        width: 175,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 8,
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },

    menuItem: {
        paddingHorizontal: 15,
        paddingVertical: 14,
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