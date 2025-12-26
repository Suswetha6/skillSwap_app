import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import api from '../../src/services/api';
import { useSelector } from 'react-redux';
import { useFocusEffect, useRouter } from 'expo-router';

export default function RequestsScreen() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useSelector(state => state.auth);
    const router = useRouter();

    const fetchRequests = async () => {
        try {
            const res = await api.get('/requests');
            setRequests(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchRequests();
        }, [])
    );

    const handleStatusUpdate = async (id, status) => {
        try {
            await api.put(`/requests/${id}`, { status });
            fetchRequests();
        } catch (err) {
            Alert.alert("Error", "Failed to update status");
        }
    };

    const renderItem = ({ item }) => {
        const isIncoming = item.receiver._id === user._id;
        const otherUser = isIncoming ? item.sender : item.receiver;

        return (
            <View style={styles.card}>
                <Text style={styles.title}>
                    {isIncoming ? `Request from ${otherUser.username}` : `Request to ${otherUser.username}`}
                </Text>
                <Text>Requested: {item.skill_requested}</Text>
                <Text>Offered: {item.skill_offered}</Text>
                <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
                    Status: {item.status.toUpperCase()}
                </Text>

                {isIncoming && item.status === 'pending' && (
                    <View style={styles.actions}>
                        <TouchableOpacity style={[styles.btn, styles.acceptBtn]} onPress={() => handleStatusUpdate(item._id, 'accepted')}>
                            <Text style={styles.btnText}>Accept</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.btn, styles.rejectBtn]} onPress={() => handleStatusUpdate(item._id, 'rejected')}>
                            <Text style={styles.btnText}>Reject</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {item.status === 'accepted' && (
                    <TouchableOpacity
                        style={[styles.btn, styles.chatBtn]}
                        onPress={() => router.push({ pathname: '/chat/[id]', params: { id: otherUser._id, username: otherUser.username } })}
                    >
                        <Text style={styles.btnText}>Chat</Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    const getStatusColor = (status) => {
        if (status === 'accepted') return 'green';
        if (status === 'rejected') return 'red';
        return 'orange';
    };

    if (loading) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

    return (
        <View style={styles.container}>
            <FlatList
                data={requests}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 10 }}
                ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 20 }}>No requests found.</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 2 },
    title: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
    status: { fontWeight: 'bold', marginTop: 5 },
    actions: { flexDirection: 'row', marginTop: 10 },
    btn: { padding: 10, borderRadius: 5, marginRight: 10, alignItems: 'center', justifyContent: 'center' },
    acceptBtn: { backgroundColor: 'green' },
    rejectBtn: { backgroundColor: 'red' },
    chatBtn: { backgroundColor: '#6200ee', marginTop: 10, width: '100%' },
    btnText: { color: '#fff', fontWeight: 'bold' },
});
