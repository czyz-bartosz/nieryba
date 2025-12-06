import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

interface Step {
  image: string;
  description: string;
}

const steps: Step[] = [
  { image: require('../assets/step1.png'), description: 'Step 1: Do this first' },
  { image: require('../assets/step2.png'), description: 'Step 2: Then do that' },
  { image: require('../assets/step3.png'), description: 'Step 3: Continue with this' },
];

export default function StepsScreen() {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const route = useRoute();
  const { url } = route.params as { url: string };
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigation.navigate('FinalStepScreen', { url }); // ostatni krok
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.stepContainer}>
        <Image source={steps[currentStep].image} style={styles.image} />
        <Text style={styles.description}>{steps[currentStep].description}</Text>
      </View>
      <TouchableOpacity style={styles.nextButton} onPress={nextStep}>
        <Text style={styles.nextButtonText}>
          {currentStep < steps.length - 1 ? 'Next Step' : 'Finish'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-between', padding: 20, backgroundColor: '#f2f3f7' },
  stepContainer: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  image: { width: 300, height: 300, resizeMode: 'contain', marginBottom: 20 },
  description: { fontSize: 18, textAlign: 'center', color: '#333' },
  nextButton: { backgroundColor: '#6858e9', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
