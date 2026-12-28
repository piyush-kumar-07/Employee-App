
import React, { useState } from 'react';

import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

import type { CreateEmployeeInput } from '../../services/employeeServices';
import { useAppDispatch } from '../../hooks/reduxHooks';
import { editEmployee } from '../../features/employees/employeeThunks';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'EditEmployee'
>;

function EditEmployeeScreen({ navigation, route }: Props) {
    const { employee } = route.params;

    const dispatch = useAppDispatch();

    const [form, setForm] = useState<CreateEmployeeInput>({
        firstName: employee.firstName ?? '',
        lastName: employee.lastName ?? '',
        email: employee.email ?? '',
        phone: employee.phone ?? '',
        department: employee.company?.department ?? '',
        title: employee.company?.title ?? '',
    });

    const [loading, setLoading] = useState(false);

    const updateField = (
        field: keyof CreateEmployeeInput,
        value: string,
    ) => {
        setForm(current => ({
            ...current,
            [field]: value,
        }));
    };

    const handleSubmit = async () => {
        const firstName = form.firstName.trim();
        const lastName = form.lastName.trim();
        const email = form.email.trim();
        const phone = form.phone.trim();
        const department = form.department.trim();
        const title = form.title.trim();

        // Required field validation
        if (
            !firstName ||
            !lastName ||
            !email ||
            !phone ||
            !department ||
            !title
        ) {
            Alert.alert(
                'Missing information',
                'Please complete all fields.',
            );
            return;
        }

        // Email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            Alert.alert(
                'Invalid email',
                'Please enter a valid email address.',
            );
            return;
        }

        const updatedInput: CreateEmployeeInput = {
            firstName,
            lastName,
            email,
            phone,
            department,
            title,
        };

        try {
            setLoading(true);

            await dispatch(
                editEmployee({
                    id: employee.id,
                    employee: updatedInput,
                }),
            ).unwrap();

            navigation.goBack();

            Alert.alert(
                'Success',
                'Employee updated successfully.',
            );
        } catch (error) {
            console.log('Update employee error:', error);

            Alert.alert(
                'Update failed',
                typeof error === 'string'
                    ? error
                    : 'Unable to update the employee. Please try again.',
            );
        } finally {
            setLoading(false);
        }
    };

    const renderField = (
        label: string,
        field: keyof CreateEmployeeInput,
        placeholder: string,
        keyboardType: 'default' | 'email-address' | 'phone-pad' = 'default',
    ) => (
        <View style={styles.field} key={field}>
            <Text style={styles.label}>{label}</Text>

            <TextInput
                style={styles.input}
                value={form[field]}
                onChangeText={value => updateField(field, value)}
                placeholder={placeholder}
                placeholderTextColor="#94A3B8"
                keyboardType={keyboardType}
                autoCapitalize={field === 'email' ? 'none' : 'words'}
                autoCorrect={false}
                editable={!loading}
            />
        </View>
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Page Header */}
                <View style={styles.header}>
                    <Text style={styles.headerLabel}>
                        EMPLOYEE MANAGEMENT
                    </Text>

                    <Text style={styles.heading}>
                        Edit Employee
                    </Text>

                    <Text style={styles.subtitle}>
                        Update the employee's information below.
                    </Text>
                </View>

                {/* Personal Information */}
                <View style={styles.card}>
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionIcon}>
                            <Text style={styles.sectionIconText}>
                                ♙
                            </Text>
                        </View>

                        <View>
                            <Text style={styles.sectionTitle}>
                                Personal Information
                            </Text>

                            <Text style={styles.sectionSubtitle}>
                                Update employee contact details
                            </Text>
                        </View>
                    </View>

                    {renderField(
                        'First Name',
                        'firstName',
                        'Enter first name',
                    )}

                    {renderField(
                        'Last Name',
                        'lastName',
                        'Enter last name',
                    )}

                    {renderField(
                        'Email Address',
                        'email',
                        'name@example.com',
                        'email-address',
                    )}

                    {renderField(
                        'Phone Number',
                        'phone',
                        'Enter phone number',
                        'phone-pad',
                    )}
                </View>

                {/* Work Information */}
                <View style={styles.card}>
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

                        <View>
                            <Text style={styles.sectionTitle}>
                                Work Information
                            </Text>

                            <Text style={styles.sectionSubtitle}>
                                Update department and designation
                            </Text>
                        </View>
                    </View>

                    {renderField(
                        'Department',
                        'department',
                        'e.g. Engineering',
                    )}

                    {renderField(
                        'Job Title',
                        'title',
                        'e.g. Software Developer',
                    )}
                </View>

                {/* Save Changes */}
                <Pressable
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                        loading && styles.buttonDisabled,
                    ]}
                    onPress={handleSubmit}
                    disabled={loading}
                    accessibilityRole="button"
                >
                    {loading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.buttonText}>
                            Save Changes
                        </Text>
                    )}
                </Pressable>

                <Text style={styles.footerText}>
                    Review the updated information before saving.
                </Text>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 35,
        flexGrow: 1,
    },

    // Header
    header: {
        marginBottom: 25,
    },

    headerLabel: {
        color: '#64748B',
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 1.3,
        marginBottom: 7,
    },

    heading: {
        fontSize: 29,
        fontWeight: '800',
        color: '#172033',
        letterSpacing: -0.5,
    },

    subtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 6,
    },

    // Form Cards
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 19,
        padding: 18,
        borderWidth: 1,
        borderColor: '#E8ECF3',
        marginBottom: 17,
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
        marginBottom: 23,
    },

    sectionIcon: {
        width: 45,
        height: 45,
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
        fontSize: 22,
        color: '#4338CA',
        fontWeight: '700',
    },

    workIconText: {
        color: '#15803D',
    },

    sectionTitle: {
        color: '#172033',
        fontSize: 15,
        fontWeight: '800',
    },

    sectionSubtitle: {
        color: '#94A3B8',
        fontSize: 11,
        marginTop: 4,
    },

    // Input Fields
    field: {
        marginBottom: 19,
    },

    label: {
        color: '#334155',
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 9,
    },

    input: {
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        minHeight: 52,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        color: '#172033',
    },

    // Save Button
    button: {
        backgroundColor: '#4338CA',
        borderRadius: 13,
        minHeight: 53,
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 3,
        elevation: 2,
        shadowColor: '#4338CA',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.18,
        shadowRadius: 5,
    },

    buttonPressed: {
        backgroundColor: '#3730A3',
        transform: [{ scale: 0.985 }],
    },

    buttonDisabled: {
        opacity: 0.65,
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '800',
    },

    footerText: {
        color: '#94A3B8',
        fontSize: 11,
        textAlign: 'center',
        marginTop: 15,
    },
});

export default EditEmployeeScreen;
