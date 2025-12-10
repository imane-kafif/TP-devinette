import React, { useState, useRef, useEffect } from 'react'; 
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
export default GuessingGame;
function GuessingGame() {
	const [length, setLength] = useState(4);
	const secretRef = useRef('');
	const [guess, setGuess] = useState('');
	const [feedback, setFeedback] = useState('');
	const [history, setHistory] = useState([]);
	const [attempts, setAttempts] = useState(0);

	const generateSecret = (len) => {
		const digits = '0123456789'.split('');
		let secret = '';
		for (let i = 0; i < len; i++) {
			const idx = Math.floor(Math.random() * digits.length);
			const removed = digits.splice(idx, 1); 
			secret += removed[0];
		}
		return secret;
	};

	const resetGame = (newLength = length) => {
		secretRef.current = generateSecret(newLength);
		setGuess('');
		setFeedback('');
		setHistory([]);
		setAttempts(0);
	};

	useEffect(() => {
		resetGame(length); 
	}, [length]);

	const checkGuess = (userGuess) => {
		if (!new RegExp(`^\\d{${length}}$`).test(userGuess)) {
			setFeedback(`Enter exactly ${length} digits`);
			return;
		}
		const secret = secretRef.current;
		let correctPosition = 0;
		let correctNumber = 0;
		for (let i = 0; i < userGuess.length; i++) {
			if (userGuess[i] === secret[i]) {
				correctPosition++;
			} else if (secret.includes(userGuess[i])) {
				correctNumber++;
			}
		}
		const fb = `${'+'.repeat(correctPosition)}${'-'.repeat(correctNumber)}` || 'No matches';
		setFeedback(fb);
		setHistory(prev => [{ guess: userGuess, feedback: fb }, ...prev]);
		const newAttempts = attempts + 1;
		setAttempts(newAttempts);

		if (correctPosition === length) {
			const nextLength = Math.min(8, length + 1);
			setFeedback(`++++ — You guessed it in ${newAttempts} attempts! New secret generated (length ${nextLength}).`);
			setTimeout(() => {
				setLength(nextLength); 
			}, 1400);
		}
	};

	const giveUp = () => {
		const revealed = secretRef.current;
		setFeedback(`Secret was: ${revealed} — New secret generated (same length).`);
		setTimeout(() => resetGame(length), 1600);
	};

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Guessing Game — length {length}</Text>
			<TextInput
				style={styles.input}
				value={guess}
				onChangeText={setGuess}
				placeholder={`Enter ${length} digits`}
				keyboardType="numeric"
				maxLength={length}
			/>
			<View style={{ marginVertical: 8 }}>
				<Button title="Submit Guess" onPress={() => checkGuess(guess)} />
			</View>
			<View style={{ marginBottom: 8 }}>
				<Button title="Give Up (reveal & reset)" onPress={giveUp} />
			</View>
			<Text style={styles.feedback}>{feedback}</Text>

			<Text style={{ marginTop: 12, fontWeight: 'bold' }}>Attempts: {attempts}</Text>
			<ScrollView style={{ marginTop: 8, maxHeight: 200 }}>
				{history.map((h, idx) => (
					<View key={idx} style={{ paddingVertical: 4 }}>
						<Text>{h.guess} → {h.feedback}</Text>
					</View>
				))}
			</ScrollView>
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
	input: {
		borderWidth: 1,
		borderColor: '#ccc',
		padding: 8,
		marginBottom: 12,
		borderRadius: 4,
	},
	feedback: {
		marginTop: 12,
		fontSize: 18,
		textAlign: 'center',
	},
});