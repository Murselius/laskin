import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {

  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [result, setResult] = useState('Result: ');

  const handleAddition = () => {
    const result = Number(input1) + Number(input2);
    setResult(`Result: ${result}`);
  }

  const handleSubtraction = () => {
    const result = Number(input1) - Number(input2);
    setResult(`Result: ${result}`);
  }
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
          <Text style={{fontWeight: 'bold'}}>{result}</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={input1}
            onChangeText={setInput1}
            />
            <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={input2}
            onChangeText={setInput2}
            />
            <View style={styles.inner}>
              <Button title="+" onPress={handleAddition} />
              <Button title="-" onPress={handleSubtraction} />
            </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    flexDirection: 'row',
    gap: 30,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 30,
  },
  input: {
    fontWeight: 'bold',
    borderWidth: 1,
    width: 200,
    height: 50
  }
});
