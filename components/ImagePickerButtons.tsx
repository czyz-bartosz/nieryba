import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

interface Props {
  onPickImage: () => void;
  onTakePhoto: () => void;
  isLoading: boolean;
}

export default function ImagePickerButtons({ onPickImage, onTakePhoto, isLoading }: Props) {
  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        style={[styles.button, isLoading && styles.disabledButton]}
        onPress={onPickImage}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>Pick Image</Text>
      </TouchableOpacity>
      {/* <TouchableOpacity
        style={[styles.button, isLoading && styles.disabledButton]}
        onPress={onTakePhoto}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>Take Photo</Text>
      </TouchableOpacity> */}
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-evenly', padding: 10 },
  button: { backgroundColor: '#6858e9', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  disabledButton: { backgroundColor: '#b3aedb' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
