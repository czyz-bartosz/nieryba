import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OcrLinkScreen from './screens/OcrLinkScreen';
// import NextScreen from './screens/NextScreen';
import StepsScreen from './screens/StepsScreen';
import FinalStepScreen from './screens/FinalStepScreen';
import FinalResultScreen from './screens/FinalResultScreen';
import HomeScreen from './screens/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="OcrLinkScreen" component={OcrLinkScreen} />
        <Stack.Screen name="StepsScreen" component={StepsScreen} />
        <Stack.Screen name="FinalStepScreen" component={FinalStepScreen} />
        <Stack.Screen name="FinalResultScreen" component={FinalResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
