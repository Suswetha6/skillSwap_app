import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import api from '../../src/services/api';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/users');
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRequest = (user) => {
        Alert.prompt(
            "Send Request",
            `What skill do you want from ${user.username}?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Next",
                    onPress: (skillRequested) => {
                        Alert.prompt(
                            "Offer Skill",
                            "What skill do you offer in return?",
                            [
                                { text: "Cancel", style: "cancel" },
                                {
                                    text: "Send",
                                    onPress: async (skillOffered) => {
                                        try {
                                            await api.post('/requests', {
                                                receiverId: user._id,
                                                skill_requested: skillRequested,
                                                skill_offered: skillOffered
                                            });
                                            Alert.alert("Success", "Request Sent!");
                                        } catch (err) {
                                            Alert.alert("Error", "Failed to send request");
                                        }
                                    }
                                }
                            ]
                        );
                    }
                }
            ]
        );
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.header}>
                <Ionicons name="person-circle-outline" size={40} color="#6200ee" />
                <View style={styles.headerText}>
                    <Text style={styles.username}>{item.username}</Text>
                    <Text style={styles.email}>{item.email}</Text>
                </View>
            </View>

            <View style={styles.skillsContainer}>
                <Text style={styles.skillLabel}>Offers:</Text>
                <View style={styles.tags}>
                    {item.skills_offered.map((skill, index) => (
                        <View key={index} style={styles.tag}><Text style={styles.tagText}>{skill}</Text></View>
                    ))}
                </View>
            </View>

            <View style={styles.skillsContainer}>
                <Text style={styles.skillLabel}>Wants:</Text>
                <View style={styles.tags}>
                    {item.skills_wanted.map((skill, index) => (
                        <View key={index} style={[styles.tag, styles.wantedTag]}><Text style={[styles.tagText, styles.wantedTagText]}>{skill}</Text></View>
                    ))}
                </View>
            </View>

            <TouchableOpacity style={styles.button} onPress={() => handleRequest(item)}>
                <Text style={styles.buttonText}>Request Swap</Text>
            </TouchableOpacity>
        </View>
    );

    if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 10 }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    headerText: { marginLeft: 10 },
    username: { fontSize: 18, fontWeight: 'bold' },
    email: { color: 'gray' },
    skillsContainer: { marginBottom: 10 },
    skillLabel: { fontWeight: 'bold', marginBottom: 5 },
    tags: { flexDirection: 'row', flexWrap: 'wrap' },
    tag: { backgroundColor: '#e0e0e0', borderRadius: 15, paddingHorizontal: 10, paddingVertical: 5, marginRight: 5, marginBottom: 5 },
    tagText: { fontSize: 12 },
    wantedTag: { backgroundColor: '#ffe0e0' },
    wantedTagText: { color: '#d32f2f' },
    button: { backgroundColor: '#6200ee', padding: 10, borderRadius: 5, alignItems: 'center', marginTop: 5 },
    buttonText: { color: '#fff', fontWeight: 'bold' },
});
