import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  const handleStart = () => {
    // Przekierowanie do StepsScreen
    navigation.navigate('StepsScreen', {
  steps: [
    { image: require('../assets/step1.jpg'), description: 'Step 1: Click on the URL' },
    { image: require('../assets/step2.jpg'), description: 'Step 2: Copy' },
  ],
  finalScreen: 'LinkScreen',
  url: '',
})
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.wrapper}>
        <Text style={styles.title}>Ja NieRyba!</Text>
        <Text style={styles.title}>by złapać się na phishing</Text>
        <TouchableOpacity style={styles.button} onPress={handleStart}>
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f2f3f7' },
  wrapper: { alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40 },
  button: { backgroundColor: '#6858e9', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
