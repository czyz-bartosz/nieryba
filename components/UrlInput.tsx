import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

interface Props {
  url: string;
  setUrl: (text: string) => void;
  urlError: string;
  onNext: () => void;
}

export default function UrlInput({ url, setUrl, urlError, onNext }: Props) {
  return (
    <View style={styles.urlContainer}>
      <Text style={styles.label}>Paste the URL:</Text>
      <TextInput
        style={[styles.input, urlError ? styles.inputError : null]}
        placeholder="example.com"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {urlError ? <Text style={styles.errorText}>{urlError}</Text> : null}

      <TouchableOpacity style={styles.nextButton} onPress={onNext}>
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  urlContainer: { backgroundColor: '#fff', borderRadius: 12, padding: 20, marginBottom: 15 },
  label: { fontWeight: 'bold', marginBottom: 10, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 12, fontSize: 16, marginBottom: 10 },
  inputError: { borderColor: 'red' },
  errorText: { color: 'red', marginBottom: 10 },
  nextButton: { backgroundColor: '#6858e9', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
