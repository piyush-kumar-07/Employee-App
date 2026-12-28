
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Switch,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { toggleTheme } from '../features/theme/themeSlice';
import type { SettingsScreenProps } from '../navigation/AppNavigator';

function SettingsScreen({ navigation }: SettingsScreenProps) {
    const dispatch = useAppDispatch();

    const isDarkMode = useAppSelector(
        state => state.theme.isDarkMode,
    );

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
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View>
                    <Text style={[styles.heading, { color: colors.title }]}>
                        Settings
                    </Text>
                    <Text style={[styles.subtitle, { color: colors.subtitle }]}>
                        Manage your app preferences
                    </Text>
                </View>

                <View style={[
                    styles.headerIcon,
                    { backgroundColor: colors.iconBackground },
                ]}>
                    <Text style={{ fontSize: 22 }}>⚙</Text>
                </View>
            </View>

            {/* Profile */}
            <View style={[
                styles.profileCard,
                { backgroundColor: colors.primary },
            ]}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>HR</Text>
                </View>

                <View style={{ flex: 1, marginLeft: 14 }}>
                    <Text style={styles.profileName}>
                        HR Administrator
                    </Text>
                    <Text style={styles.profileRole}>
                        App Administrator
                    </Text>
                </View>
            </View>

            {/* Appearance */}
            <Text style={styles.sectionTitle}>APPEARANCE</Text>

            <View style={[
                styles.sectionCard,
                { backgroundColor: colors.card, borderColor: colors.border },
            ]}>
                <View style={styles.settingItem}>
                    <View style={[
                        styles.settingIcon,
                        { backgroundColor: colors.iconBackground },
                    ]}>
                        <Text style={styles.iconText}>
                            {isDarkMode ? '🌙' : '☀️'}
                        </Text>
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={[styles.settingTitle, { color: colors.title }]}>
                            Dark Mode
                        </Text>
                        <Text style={[styles.settingSubtitle, { color: colors.subtitle }]}>
                            {isDarkMode ? 'Dark theme enabled' : 'Light theme enabled'}
                        </Text>
                    </View>

                    <Switch
                        value={isDarkMode}
                        onValueChange={(value) => {
                            if (value !== isDarkMode) {
                                dispatch(toggleTheme());
                            }
                        }}
                        trackColor={{
                            false: '#CBD5E1',
                            true: '#6366F1',
                        }}
                        thumbColor="#FFFFFF"
                    />
                </View>
            </View>

            {/* General */}
            <Text style={styles.sectionTitle}>GENERAL</Text>

            <View style={[
                styles.sectionCard,
                { backgroundColor: colors.card, borderColor: colors.border },
            ]}>
                <TouchableOpacity
                    style={styles.settingItem}
                    activeOpacity={0.7}
                    onPress={() => navigation.navigate('Employees')}
                >
                    <View style={[
                        styles.settingIcon,
                        { backgroundColor: colors.iconBackground },
                    ]}>
                        <Text style={styles.iconText}>👥</Text>
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={[styles.settingTitle, { color: colors.title }]}>
                            Employee Management
                        </Text>
                        <Text style={[styles.settingSubtitle, { color: colors.subtitle }]}>
                            View and manage employees
                        </Text>
                    </View>

                    <Text style={[styles.arrow, { color: colors.subtitle }]}>›</Text>
                </TouchableOpacity>

                <View style={[styles.separator, { backgroundColor: colors.border }]} />

                <TouchableOpacity
                    style={styles.settingItem}
                    activeOpacity={0.7}
                    onPress={() => navigation.navigate('Departments')}
                >
                    <View style={[
                        styles.settingIcon,
                        { backgroundColor: colors.iconBackground },
                    ]}>
                        <Text style={styles.iconText}>🏢</Text>
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={[styles.settingTitle, { color: colors.title }]}>
                            Departments
                        </Text>
                        <Text style={[styles.settingSubtitle, { color: colors.subtitle }]}>
                            View departments and employee counts
                        </Text>
                    </View>

                    <Text style={[styles.arrow, { color: colors.subtitle }]}>›</Text>
                </TouchableOpacity>
            </View>

            {/* App Info */}
            <Text style={styles.sectionTitle}>APP INFORMATION</Text>

            <View style={[
                styles.sectionCard,
                { backgroundColor: colors.card, borderColor: colors.border },
            ]}>
                <View style={styles.settingItem}>
                    <View style={[
                        styles.settingIcon,
                        { backgroundColor: colors.iconBackground },
                    ]}>
                        <Text style={styles.iconText}>📱</Text>
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={[styles.settingTitle, { color: colors.title }]}>
                            App Version
                        </Text>
                        <Text style={[styles.settingSubtitle, { color: colors.subtitle }]}>
                            Version 1.0.0
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={[styles.footerTitle, { color: colors.subtitle }]}>
                    Employee Management
                </Text>
                <Text style={[styles.footerSubtitle, { color: colors.subtitle }]}>
                    Built to simplify employee management.
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    content: {
        padding: 20,
        paddingBottom: 32,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    heading: {
        fontSize: 27,
        fontWeight: '900',
    },
    subtitle: {
        fontSize: 13,
        marginTop: 5,
    },
    headerIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileCard: {
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 28,
    },
    avatar: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 17,
        fontWeight: '900',
        color: '#4338CA',
    },
    profileName: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    profileRole: {
        fontSize: 12,
        color: '#DDE2FF',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1.2,
        marginBottom: 12,
        marginLeft: 4,
    },
    sectionCard: {
        borderRadius: 18,
        paddingHorizontal: 15,
        marginBottom: 26,
        borderWidth: 1,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
    },
    settingIcon: {
        width: 42,
        height: 42,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconText: {
        fontSize: 19,
    },
    settingInfo: {
        flex: 1,
        marginLeft: 13,
    },
    settingTitle: {
        fontSize: 14,
        fontWeight: '700',
    },
    settingSubtitle: {
        fontSize: 12,
        marginTop: 4,
    },
    arrow: {
        fontSize: 24,
    },
    separator: {
        height: 1,
        marginLeft: 55,
    },
    footer: {
        alignItems: 'center',
        marginTop: 4,
        paddingVertical: 18,
    },
    footerTitle: {
        fontSize: 13,
        fontWeight: '800',
    },
    footerSubtitle: {
        fontSize: 11,
        marginTop: 5,
    },
});

export default SettingsScreen;
