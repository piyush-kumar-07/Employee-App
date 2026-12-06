import React from "react";
import { View, Text, StyleSheet } from 'react-native';

function SettingsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Settings</Text>
            <Text style={styles.subtitle}>
                App Settings will be available here.
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,

    },
    title: {
        fontSize: 25,
        fontWeight: '900',
        color: "#172033",
    },
    subtitle: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 8,
    }
});
export default SettingsScreen;
