import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { registerUser } from '../../src/redux/authSlice';
import { useRouter, Link } from 'expo-router';

export default function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [skillsOffered, setSkillsOffered] = useState('');
    const [skillsWanted, setSkillsWanted] = useState('');
    const [bio, setBio] = useState('');

    const dispatch = useDispatch();

    const handleRegister = async () => {
        if (!username || !email || !password) {
            Alert.alert('Error', 'Please fill in required fields');
            return;
        }

        const userData = {
            username,
            email,
            password,
            skills_offered: skillsOffered.split(',').map(s => s.trim()).filter(s => s),
            skills_wanted: skillsWanted.split(',').map(s => s.trim()).filter(s => s),
            bio
        };

        const resultAction = await dispatch(registerUser(userData));
        if (registerUser.fulfilled.match(resultAction)) {
            // Navigation handled in _layout
        } else {
            Alert.alert('Registration Failed', resultAction.payload || 'Something went wrong');
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Create Account</Text>

            <TextInput style={styles.input} placeholder="Username" value={username} onChangeText={setUsername} />
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

            <Text style={styles.label}>Skills Offered (comma separated)</Text>
            <TextInput style={styles.input} placeholder="e.g. Python, Design" value={skillsOffered} onChangeText={setSkillsOffered} />

            <Text style={styles.label}>Skills Wanted (comma separated)</Text>
            <TextInput style={styles.input} placeholder="e.g. Cooking, Spanish" value={skillsWanted} onChangeText={setSkillsWanted} />

            <TextInput style={[styles.input, styles.textArea]} placeholder="Bio" value={bio} onChangeText={setBio} multiline />

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>

            <Link href="/auth/login" asChild>
                <TouchableOpacity>
                    <Text style={styles.linkText}>Already have an account? Login</Text>
                </TouchableOpacity>
            </Link>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 32, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#6200ee' },
    label: { fontSize: 14, color: '#666', marginBottom: 5, marginLeft: 5 },
    input: { height: 50, borderColor: '#ddd', borderWidth: 1, borderRadius: 8, paddingHorizontal: 15, marginBottom: 15 },
    textArea: { height: 80, paddingTop: 15 },
    button: { backgroundColor: '#6200ee', height: 50, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    linkText: { marginTop: 20, textAlign: 'center', color: '#6200ee' },
});
