import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import api from '../../src/services/api';
import { useSelector } from 'react-redux';
import { Ionicons } from '@expo/vector-icons';

export default function ChatScreen() {
    const { id, username } = useLocalSearchParams();
    const { user } = useSelector(state => state.auth);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const flatListRef = useRef();

    const fetchMessages = async () => {
        try {
            const res = await api.get(`/messages/${id}`);
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 3000); // Poll every 3s
        return () => clearInterval(interval);
    }, [id]);

    const handleSend = async () => {
        if (!newMessage.trim()) return;

        try {
            const msg = newMessage;
            setNewMessage('');
            await api.post('/messages', { receiverId: id, message: msg });
            fetchMessages();
        } catch (err) {
            console.error(err);
        }
    };

    const renderItem = ({ item }) => {
        const isMe = item.sender === user._id;
        return (
            <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
                <Text style={[styles.msgText, isMe ? styles.myMsgText : styles.theirMsgText]}>{item.message}</Text>
            </View>
        );
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <Stack.Screen options={{ title: username || 'Chat' }} />

            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 10 }}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            />

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    value={newMessage}
                    onChangeText={setNewMessage}
                />
                <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                    <Ionicons name="send" size={24} color="#fff" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    bubble: { padding: 10, borderRadius: 10, maxWidth: '80%', marginBottom: 10 },
    myBubble: { alignSelf: 'flex-end', backgroundColor: '#6200ee' },
    theirBubble: { alignSelf: 'flex-start', backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
    msgText: { fontSize: 16 },
    myMsgText: { color: '#fff' },
    theirMsgText: { color: '#000' },
    inputContainer: { flexDirection: 'row', padding: 10, backgroundColor: '#fff', alignItems: 'center' },
    input: { flex: 1, height: 40, borderWidth: 1, borderColor: '#ddd', borderRadius: 20, paddingHorizontal: 15, marginRight: 10 },
    sendBtn: { backgroundColor: '#6200ee', width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
});
