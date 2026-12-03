import React from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

export function LoadingView({ message }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

export function ErrorView({ message, onRetry }) {
  return (
    <View style={styles.center}>
      <Text style={styles.error}>Error: {message}</Text>
      {onRetry ? (
        <View style={styles.retry}>
          <Button title="Retry" onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: { marginTop: 12 },
  error: { color: '#b00020', textAlign: 'center' },
  retry: { marginTop: 16 },
});
