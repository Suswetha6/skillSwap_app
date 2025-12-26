import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../../src/redux/authSlice';
import api from '../../src/services/api';

export default function ProfileScreen() {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();

    const [isEditing, setIsEditing] = useState(false);
    const [skillsOffered, setSkillsOffered] = useState(user?.skills_offered?.join(', ') || '');
    const [skillsWanted, setSkillsWanted] = useState(user?.skills_wanted?.join(', ') || '');
    const [bio, setBio] = useState(user?.bio || '');

    const handleLogout = () => {
        dispatch(logoutUser());
    };

    const handleSave = async () => {
        try {
            const updatedData = {
                skills_offered: skillsOffered.split(',').map(s => s.trim()).filter(s => s),
                skills_wanted: skillsWanted.split(',').map(s => s.trim()).filter(s => s),
                bio
            };
            await api.put('/users/profile', updatedData);
            Alert.alert("Success", "Profile Updated");
            setIsEditing(false);
        } catch (err) {
            Alert.alert("Error", "Failed to update profile");
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{user?.username?.charAt(0).toUpperCase()}</Text></View>
                <Text style={styles.username}>{user?.username}</Text>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Bio</Text>
                {isEditing ? (
                    <TextInput style={[styles.input, styles.textArea]} value={bio} onChangeText={setBio} multiline />
                ) : (
                    <Text style={styles.text}>{bio || 'No bio added.'}</Text>
                )}
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Skills Offered</Text>
                {isEditing ? (
                    <TextInput style={styles.input} value={skillsOffered} onChangeText={setSkillsOffered} />
                ) : (
                    <View style={styles.tags}>
                        {user?.skills_offered?.map((s, i) => <View key={i} style={styles.tag}><Text>{s}</Text></View>)}
                    </View>
                )}
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Skills Wanted</Text>
                {isEditing ? (
                    <TextInput style={styles.input} value={skillsWanted} onChangeText={setSkillsWanted} />
                ) : (
                    <View style={styles.tags}>
                        {user?.skills_wanted?.map((s, i) => <View key={i} style={[styles.tag, styles.wantedTag]}><Text style={styles.wantedTagText}>{s}</Text></View>)}
                    </View>
                )}
            </View>

            {isEditing ? (
                <TouchableOpacity style={styles.button} onPress={handleSave}>
                    <Text style={styles.buttonText}>Save Changes</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity style={[styles.button, styles.editBtn]} onPress={() => setIsEditing(true)}>
                    <Text style={[styles.buttonText, { color: '#6200ee' }]}>Edit Profile</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity style={[styles.button, styles.logoutBtn]} onPress={handleLogout}>
                <Text style={[styles.buttonText, { color: 'red' }]}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
    header: { alignItems: 'center', marginBottom: 30 },
    avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#6200ee', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
    avatarText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
    username: { fontSize: 24, fontWeight: 'bold' },
    email: { color: 'gray' },
    section: { marginBottom: 20 },
    label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5, color: '#333' },
    text: { fontSize: 16, color: '#555' },
    input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, fontSize: 16 },
    textArea: { height: 80, textAlignVertical: 'top' },
    tags: { flexDirection: 'row', flexWrap: 'wrap' },
    tag: { backgroundColor: '#e0e0e0', borderRadius: 15, paddingHorizontal: 10, paddingVertical: 5, marginRight: 5, marginBottom: 5 },
    wantedTag: { backgroundColor: '#ffe0e0' },
    wantedTagText: { color: '#d32f2f' },
    button: { height: 50, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10, backgroundColor: '#6200ee' },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    editBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#6200ee' },
    logoutBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: 'red', marginTop: 20 },
});
