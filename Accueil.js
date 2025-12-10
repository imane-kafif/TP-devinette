import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';  
export default Accueil;
function Accueil({ navigation }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Accueil</Text>
            <Button title="Play Guessing Game" onPress={() => navigation.navigate('GuessingGame')} />
        </View>
    );
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
		justifyContent: 'center',
	},
	title: {
		fontSize: 24,
		marginBottom: 12,
		textAlign: 'center',
	},
});