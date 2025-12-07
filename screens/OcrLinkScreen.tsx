import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  launchCameraAsync,
  launchImageLibraryAsync,
  PermissionStatus,
  requestCameraPermissionsAsync,
  requestMediaLibraryPermissionsAsync,
} from 'expo-image-picker';
import { extractTextFromImage, isSupported } from 'expo-text-extractor';
import {fingerprintMap} from '../mapa';

import ImagePickerButtons from '../components/ImagePickerButtons';
import ImagePreview from '../components/ImagePreview';
import TextResults from '../components/TextResults';
import UrlInput from '../components/UrlInput';

export default function OcrLinkScreen() {
  const navigation = useNavigation();
  const [result, setResult] = useState<string[]>([]);
  const [imageUri, setImageUri] = useState<string>();
  const [cameraPermission, setCameraPermission] = useState<PermissionStatus | null>(null);
  const [galleryPermission, setGalleryPermission] = useState<PermissionStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [url, setUrl] = useState<string>('');
  const [urlError, setUrlError] = useState<string>('');

useEffect(() => {
  if (url) validateUrl(url);
}, [url]);

  const extractUrl = (textArray: string[]) => {
    const urlRegex = /((https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([\/\w?=&.-]*)?)/gi;
    for (const line of textArray) {
      const match = line.match(urlRegex);
      if (match) {
        return match[0];
      }
    }
    return '';
  };

const validateUrl = (input: string) => {
  const trimmed = input.trim();
  const urlRegex = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([\/\w?=&.-]*)?$/i;
  console.log('Validating URL:', trimmed);
  if (!urlRegex.test(trimmed)) {
    setUrlError('Invalid URL');
  } else if (fingerprintMap[trimmed.toLowerCase()] === undefined) {
    setUrlError('URL not recognized in fingerprint map');
  } else {
    setUrlError('');
  }
};

  useEffect(() => {
    const getPermissions = async () => {
      const cameraPermissionResult = await requestCameraPermissionsAsync();
      setCameraPermission(cameraPermissionResult.status);

      const galleryPermissionResult = await requestMediaLibraryPermissionsAsync();
      setGalleryPermission(galleryPermissionResult.status);
    };

    getPermissions();
  }, []);

  const processImage = async (path?: string) => {
    if (!path) return;

    setImageUri(path);
    setIsLoading(true);
    setResult([]);
    setUrlError('');

    if (isSupported) {
      try {
        const extractedTexts = await extractTextFromImage(path);
        setResult(extractedTexts);
        const detectedUrl = extractUrl(extractedTexts).replaceAll("O", "0");
        setUrl(detectedUrl);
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
        Alert.alert('Permission Required', 'Please grant access to your photo library');
        const { status } = await requestMediaLibraryPermissionsAsync();
        setGalleryPermission(status);
        if (status !== PermissionStatus.GRANTED) return;
      }

      const result = await launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        const path = result.assets?.at(0)?.uri;
        await processImage(path);
      }
    } catch (error) {
      if (error instanceof Error) Alert.alert('Image Pick Error', error.message);
    }
  };

  const extractDomain = (inputUrl: string) => {
    try {
      const urlWithProtocol = inputUrl.startsWith('http') ? inputUrl : `https://${inputUrl}`;
      const urlObj = new URL(urlWithProtocol);
      return urlObj.hostname.replace(/^www\./, '');
    } catch {
      return '';
    }
  };

  const handleCameraCapture = async () => {
    try {
      if (cameraPermission !== PermissionStatus.GRANTED) {
        Alert.alert('Permission Required', 'Please grant access to your camera');
        const { status } = await requestCameraPermissionsAsync();
        setCameraPermission(status);
        if (status !== PermissionStatus.GRANTED) return;
      }

      const result = await launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        const path = result.assets?.at(0)?.uri;
        await processImage(path);
      }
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
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.wrapper}>
          {/* <ImagePickerButtons
            onPickImage={handleImagePick}
            onTakePhoto={handleCameraCapture}
            isLoading={isLoading}
          /> */}
          {/* <ImagePreview imageUri={imageUri} /> */}
          {/* <TextResults result={result} isLoading={isLoading} /> */}
          <UrlInput
            url={url}
            setUrl={(text) => {
              setUrl(extractDomain(text));
              validateUrl(text);
            }}
            urlError={urlError}
            onNext={() => {return url && !urlError && navigation.navigate('StepsScreen', {
  steps: [
    { image: require('../assets/step3.jpg'), description: 'Step 1: Click page info' },
    { image: require('../assets/step4.jpg'), description: 'Step 2: Click connection is secure' },
    { image: require('../assets/step5.jpg'), description: 'Step 3: Click certificate information' },
    { image: require('../assets/step6.jpg'), description: 'Step 4: Make a screenshot of selected information' },
  ],
  finalScreen: 'FinalStepScreen',
  url: url,
})}}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f3f7' },
  wrapper: { flex: 1, padding: 20 },
});
