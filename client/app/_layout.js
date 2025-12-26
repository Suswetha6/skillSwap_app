import { Stack } from 'expo-router';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from '../src/redux/store';
import { useEffect } from 'react';
import { loadUser } from '../src/redux/authSlice';
import { Slot, useRouter, useSegments } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';

function InitialLayout() {
    const { isAuthenticated, loading } = useSelector((state) => state.auth);
    const segments = useSegments();
    const router = useRouter();
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(loadUser());
    }, [dispatch]);

    useEffect(() => {
        if (loading) return;

        const inAuthGroup = segments[0] === 'auth';

        if (isAuthenticated && inAuthGroup) {
            router.replace('/(tabs)');
        } else if (!isAuthenticated && !inAuthGroup) {
            router.replace('/auth/login');
        }
    }, [isAuthenticated, segments, loading]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return <Slot />;
}

export default function RootLayout() {
    return (
        <Provider store={store}>
            <InitialLayout />
        </Provider>
    );
}
