import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../theme/colors';

export default function DetailsScreen({ route }) {
  const { user } = route.params || {};
  if (!user) {
    return (
      <LinearGradient colors={[colors.bgStart, colors.bgEnd]} style={{ flex: 1 }}>
        <SafeAreaView style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.title}>No user data provided.</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }
  return (
    <LinearGradient colors={[colors.bgStart, colors.bgEnd]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{user.name}</Text>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{user.email}</Text>
          <Text style={styles.label}>Username</Text>
          <Text style={styles.value}>{user.username}</Text>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>{user.phone}</Text>
          <Text style={styles.label}>Website</Text>
          <Text style={styles.value}>{user.website}</Text>
          <Text style={styles.label}>Company</Text>
          <Text style={styles.value}>{user.company?.name}</Text>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>
            {user.address?.suite}, {user.address?.street}, {user.address?.city} {user.address?.zipcode}
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 12, color: colors.text },
  label: { marginTop: 10, fontWeight: '700', color: colors.textMuted },
  value: { color: colors.text },
});
