import React from 'react';
import { ScrollView, Text, View, ActivityIndicator, StyleSheet } from 'react-native';

interface Props {
  result: string[];
  isLoading: boolean;
}

export default function TextResults({ result, isLoading }: Props) {
  return (
    <ScrollView style={styles.resultsContainer} contentContainerStyle={styles.scrollContainer}>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6858e9" />
          <Text style={styles.loadingText}>Extracting text...</Text>
        </View>
      ) : result.length > 0 ? (
        result.map((line, index) => <Text key={index}>{line}</Text>)
      ) : (
        <Text style={styles.noResultsText}>No text detected</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  resultsContainer: { flex: 1, backgroundColor: '#fff', borderRadius: 12, marginBottom: 15 },
  scrollContainer: { padding: 15 },
  loadingContainer: { alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, color: '#6858e9' },
  noResultsText: { textAlign: 'center', color: '#888', marginTop: 10 },
});
