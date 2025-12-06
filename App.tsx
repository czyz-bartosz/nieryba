import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
// import NextScreen from './screens/NextScreen';
import StepsScreen from './screens/StepsScreen';
import FinalStepScreen from './screens/FinalStepScreen';
import FinalResultScreen from './screens/FinalResultScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="StepsScreen" component={StepsScreen} />
        <Stack.Screen name="FinalStepScreen" component={FinalStepScreen} />
        <Stack.Screen name="FinalResultScreen" component={FinalResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
