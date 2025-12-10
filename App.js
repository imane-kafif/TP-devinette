import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Accueil from './Accueil';
import GuessingGame from './GuessingGame';

const Stack = createNativeStackNavigator();

export default function App() {
	return (
		<NavigationContainer>
			<Stack.Navigator initialRouteName="Accueil">
				<Stack.Screen name="Accueil" component={Accueil} />
				<Stack.Screen name="GuessingGame" component={GuessingGame} options={{ title: 'Guessing Game' }} />
			</Stack.Navigator>
		</NavigationContainer>
	);
}