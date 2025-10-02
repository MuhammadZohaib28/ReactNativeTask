import React, { useEffect, useState, useCallback, useLayoutEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Pressable, SafeAreaView, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const userEmail = useSelector(state => state.auth.user?.email);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = useCallback(async () => {
    setError('');
    try {
      setLoading(true);
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (e) {
      setError('Unable to load users. Pull to retry.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchUsers();
    setRefreshing(false);
  }, [fetchUsers]);

  const onPressItem = useCallback(
    (item) => {
      navigation.navigate('Details', { user: item });
    },
    [navigation]
  );

  const renderItem = useCallback(({ item }) => {
    return (
      <Pressable onPress={() => onPressItem(item)} style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{item.name?.[0] ?? '?'}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.email}>{item.email}</Text>
        </View>
      </Pressable>
    );
  }, [onPressItem]);

  const keyExtractor = useCallback(item => String(item.id), []);

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      ),
      title: 'Home',
    });
  }, [navigation, handleLogout]);

  return (
    <LinearGradient colors={[colors.bgStart, colors.bgEnd]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          {!!userEmail && <Text style={styles.welcome}>Welcome, {userEmail}</Text>}
        </View>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            contentContainerStyle={[styles.listContent, users.length === 0 && styles.center]}
            ListEmptyComponent={!error ? <Text style={{ color: colors.textMuted }}>No users found.</Text> : null}
          />
        )}
        {!!error && !loading && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 8 },
  welcome: { color: colors.textMuted },
  listContent: { paddingVertical: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, marginVertical: 6, padding: 14, borderRadius: 12, backgroundColor: colors.card, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  itemPressed: { opacity: 0.95 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#fff', fontWeight: '700' },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  email: { color: colors.textMuted, marginTop: 2 },
  logoutButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6, backgroundColor: colors.primaryDark },
  logoutText: { color: '#fff', fontWeight: '700' },
  errorBox: { margin: 12, padding: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.dangerBorder, backgroundColor: colors.dangerBg, borderRadius: 10 },
  errorText: { color: colors.dangerText },
});
