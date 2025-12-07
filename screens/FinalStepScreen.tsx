import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  launchCameraAsync,
  launchImageLibraryAsync,
  PermissionStatus,
  requestCameraPermissionsAsync,
  requestMediaLibraryPermissionsAsync,
} from 'expo-image-picker';
import { extractTextFromImage, isSupported } from 'expo-text-extractor';
import { fingerprintMap } from '../mapa';

export default function FinalStepScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { url: firstScreenUrl } = route.params as { url: string };
  const [imageUri, setImageUri] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [cameraPermission, setCameraPermission] = useState<PermissionStatus | null>(null);
  const [galleryPermission, setGalleryPermission] = useState<PermissionStatus | null>(null);
  const [extractedText, setExtractedText] = useState('');

  useEffect(() => {
    const getPermissions = async () => {
      const cameraPermissionResult = await requestCameraPermissionsAsync();
      setCameraPermission(cameraPermissionResult.status);

      const galleryPermissionResult = await requestMediaLibraryPermissionsAsync();
      setGalleryPermission(galleryPermissionResult.status);
    };

    getPermissions();
  }, []);
  // funkcja porównująca po wciśnięciu Finish
const handleFinish = () => {
  console.log('First screen URL:', firstScreenUrl);
  console.log('Extracted text:', extractedText);
  const success = fingerprintMap[firstScreenUrl.toLowerCase()].toLowerCase() === extractedText.toLowerCase();
  navigation.navigate('FinalResultScreen', {
    success,
    message: success
      ? 'Tekst zawiera poprawny URL z pierwszego kroku!'
      : 'Tekst nie zawiera poprawnego URL.',
  });
};

  const processImage = async (uri?: string) => {
    if (!uri) return;
    setImageUri(uri);
    setIsLoading(true);

    if (isSupported) {
      try {
        const extracted = await extractTextFromImage(uri);
        setExtractedText(extracted.join('').replace(/ +/g, '').replace(/[\r\n]+/g, '').replaceAll("O", "0").toLowerCase());
      } catch (error) {
        if (error instanceof Error) Alert.alert('Text Extraction Error', error.message);
      } finally {
        setIsLoading(false);
      }
    } else {
      setIsLoading(false);
      Alert.alert('Not Supported', 'Text extraction is not supported on this device');
    }
  };

  const handleImagePick = async () => {
    try {
      if (galleryPermission !== PermissionStatus.GRANTED) {
        const { status } = await requestMediaLibraryPermissionsAsync();
        setGalleryPermission(status);
        if (status !== PermissionStatus.GRANTED) return;
      }
      const result = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 1 });
      if (!result.canceled) processImage(result.assets?.[0]?.uri);
    } catch (error) {
      if (error instanceof Error) Alert.alert('Image Pick Error', error.message);
    }
  };

  const handleCameraCapture = async () => {
    try {
      if (cameraPermission !== PermissionStatus.GRANTED) {
        const { status } = await requestCameraPermissionsAsync();
        setCameraPermission(status);
        if (status !== PermissionStatus.GRANTED) return;
      }
      const result = await launchCameraAsync({ mediaTypes: ['images'], allowsEditing: true, quality: 1 });
      if (!result.canceled) processImage(result.assets?.[0]?.uri);
    } catch (error) {
      if (error instanceof Error) Alert.alert('Camera Error', error.message);
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleImagePick}>
              <Text style={styles.buttonText}>Pick Image</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity style={styles.button} onPress={handleCameraCapture}>
              <Text style={styles.buttonText}>Take Photo</Text>
            </TouchableOpacity> */}
          </View>

          <View style={styles.previewContainer}>
            {imageUri ? <Image source={{ uri: imageUri }} style={styles.previewImage} /> : <Text>No image selected</Text>}
          </View>

          {isLoading ? (
            <ActivityIndicator size="large" color="#6858e9" />
          ) : (
            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Extracted text will appear here"
              value={extractedText}
              onChangeText={setExtractedText}
            />
          )}

          <TouchableOpacity style={styles.nextButton} onPress={handleFinish}>
            <Text style={styles.nextButtonText}>Finish</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f3f7' },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-evenly', marginBottom: 20 },
  button: { backgroundColor: '#6858e9', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  previewContainer: { height: 200, backgroundColor: '#eee', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  previewImage: { width: '100%', height: '100%', resizeMode: 'contain' },
  textInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 12, minHeight: 100, textAlignVertical: 'top', backgroundColor: '#fff', marginBottom: 20 },
  nextButton: { backgroundColor: '#6858e9', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
