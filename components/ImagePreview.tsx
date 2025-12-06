import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface Props {
  imageUri?: string;
}

export default function ImagePreview({ imageUri }: Props) {
  return (
    <View style={styles.previewContainer}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.previewImage} />
      ) : (
        <Text style={styles.placeholderText}>No image selected</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  previewContainer: { height: 200, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eee' },
  previewImage: { width: '100%', height: '100%', resizeMode: 'contain' },
  placeholderText: { color: '#888' },
});
