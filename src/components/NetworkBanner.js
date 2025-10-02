import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import useNetworkStatus from '../hooks/useNetworkStatus';
import colors from '../theme/colors';

export default function NetworkBanner() {
  const isOnline = useNetworkStatus();
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isOnline ? colors.successBg : colors.dangerBg,
          borderBottomColor: isOnline ? colors.successBorder : colors.dangerBorder,
        },
      ]}
    >
      <Text style={[styles.text, { color: isOnline ? colors.successText : colors.dangerText }]}>
        {isOnline ? 'Online' : 'Offline'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  text: { fontWeight: '700', letterSpacing: 0.3 },
});
