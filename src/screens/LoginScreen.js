import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, SafeAreaView } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../theme/colors';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validate = useCallback(() => {
    let valid = true;
    const errs = { email: '', password: '' };
    if (!email.includes('@')) {
      errs.email = 'Please enter a valid email.';
      valid = false;
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
      valid = false;
    }
    setErrors(errs);
    return valid;
  }, [email, password]);

  const onSubmit = useCallback(() => {
    if (validate()) {
      dispatch(login({ email }));
    }
  }, [validate, dispatch, email]);

  return (
    <LinearGradient colors={[colors.bgStart, colors.bgEnd]} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Welcome Back</Text>

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="you@example.com"
            placeholderTextColor="#94a3b8"
            style={[styles.input, !!errors.email && styles.inputError]}
          />
          {!!errors.email && <Text style={styles.error}>{errors.email}</Text>}

          <Text style={styles.label}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••"
            placeholderTextColor="#94a3b8"
            style={[styles.input, !!errors.password && styles.inputError]}
          />
          {!!errors.password && <Text style={styles.error}>{errors.password}</Text>}

          <Pressable onPress={onSubmit} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Text style={styles.buttonText}>Sign In</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  title: { fontSize: 28, fontWeight: '800', marginBottom: 24, textAlign: 'center', color: colors.text },
  label: { marginTop: 12, marginBottom: 6, color: colors.textMuted, fontWeight: '600' },
  input: { backgroundColor: '#f8fafc', padding: 14, borderRadius: 10, color: colors.text, borderWidth: 1, borderColor: '#e2e8f0' },
  inputError: { borderColor: colors.dangerBorder },
  error: { color: colors.dangerText, marginTop: 6 },
  button: { marginTop: 20, backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  buttonPressed: { opacity: 0.9 },
  buttonText: { color: '#fff', fontWeight: '700', letterSpacing: 0.3 },
});
