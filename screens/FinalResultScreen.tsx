import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

type RouteParams = {
  success: boolean;
  message?: string;
};

export default function FinalResultScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { success, message } = route.params as RouteParams;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={[styles.title, success ? styles.successText : styles.failText]}>
          {success ? '✅ Success!' : '❌ Danger Detected!'}
        </Text>
        {message && <Text style={styles.message}>{message}</Text>}

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.buttonText}>Go to Start</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f2f3f7' },
  content: { justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 20 },
  successText: { color: '#28a745' },
  failText: { color: '#dc3545' },
  message: { fontSize: 18, textAlign: 'center', marginBottom: 40 },
  button: { backgroundColor: '#6858e9', paddingVertical: 14, paddingHorizontal: 30, borderRadius: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
