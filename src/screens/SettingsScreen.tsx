
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';

function SettingsScreen() {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.heading}>Settings</Text>
                    <Text style={styles.subtitle}>
                        Manage your app preferences
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <Text style={styles.headerIconText}>⚙</Text>
                </View>
            </View>

            {/* Profile Card */}
            <View style={styles.profileCard}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>HR</Text>
                </View>

                <View style={styles.profileInfo}>
                    <Text style={styles.profileName}>HR Administrator</Text>
                    <Text style={styles.profileRole}>App Administrator</Text>
                </View>

                <Text style={styles.profileArrow}>›</Text>
            </View>

            {/* General Settings */}
            <Text style={styles.sectionTitle}>GENERAL</Text>

            <View style={styles.sectionCard}>
                <SettingItem
                    icon="👥"
                    title="Employee Management"
                    subtitle="Manage employee records"
                />

                <View style={styles.separator} />

                <SettingItem
                    icon="🏢"
                    title="Departments"
                    subtitle="View employee departments"
                />
            </View>

            {/* App Information */}
            <Text style={styles.sectionTitle}>APP INFORMATION</Text>

            <View style={styles.sectionCard}>
                <SettingItem
                    icon="ℹ️"
                    title="About Application"
                    subtitle="Employee Management System"
                />

                <View style={styles.separator} />

                <View style={styles.settingItem}>
                    <View style={styles.settingIcon}>
                        <Text style={styles.settingIconText}>📱</Text>
                    </View>

                    <View style={styles.settingInfo}>
                        <Text style={styles.settingTitle}>App Version</Text>
                        <Text style={styles.settingSubtitle}>Version 1.0.0</Text>
                    </View>
                </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
                <Text style={styles.footerTitle}>Employee Management</Text>
                <Text style={styles.footerSubtitle}>
                    Built to simplify employee management.
                </Text>
            </View>
        </ScrollView>
    );
}

type SettingItemProps = {
    icon: string;
    title: string;
    subtitle: string;
};

function SettingItem({ icon, title, subtitle }: SettingItemProps) {
    return (
        <TouchableOpacity
            style={styles.settingItem}
            activeOpacity={0.7}
        >
            <View style={styles.settingIcon}>
                <Text style={styles.settingIconText}>{icon}</Text>
            </View>

            <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>{title}</Text>
                <Text style={styles.settingSubtitle}>{subtitle}</Text>
            </View>

            <Text style={styles.settingArrow}>›</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },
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
        color: '#172033',
    },
    subtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 5,
    },
    headerIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerIconText: {
        fontSize: 22,
        color: '#4338CA',
    },
    profileCard: {
        backgroundColor: '#4338CA',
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
    profileInfo: {
        flex: 1,
        marginLeft: 14,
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
    profileArrow: {
        fontSize: 28,
        color: '#FFFFFF',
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
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        paddingHorizontal: 15,
        marginBottom: 26,
        borderWidth: 1,
        borderColor: '#E8ECF3',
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
        backgroundColor: '#F1F4FA',
        justifyContent: 'center',
        alignItems: 'center',
    },
    settingIconText: {
        fontSize: 19,
    },
    settingInfo: {
        flex: 1,
        marginLeft: 13,
    },
    settingTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#172033',
    },
    settingSubtitle: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 4,
    },
    settingArrow: {
        fontSize: 24,
        color: '#94A3B8',
    },
    separator: {
        height: 1,
        backgroundColor: '#F1F3F7',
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
        color: '#64748B',
    },
    footerSubtitle: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 5,
    },
});

export default SettingsScreen;
