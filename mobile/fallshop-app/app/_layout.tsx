import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from './login-style'
import { useState } from 'react';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [email, setEmail]  = useState('')
  const [password, setPassword] = useState('') 

  const onSubmit = async () => {
    const result = await fetch(`http://192.168.0.107:3000/api/user/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({email, password})
      })

      const data = await result.json()
      alert(JSON.stringify(data))

  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <View style={styles.container}>
        <Text style={styles.text}>INITIATE VAULT ACCESS</Text>
        <TextInput onChangeText={(text) => setEmail(text)} placeholder= 'EMAIL' placeholderTextColor="#CCCCCC" style={styles.input}></TextInput>
        <TextInput onChangeText={(text) => setPassword(text)} placeholder= 'PASSWORD' placeholderTextColor="#CCCCCC"  style={styles.input}></TextInput>
        <TouchableOpacity onPress = {() => onSubmit()}style={styles.touch}><Text style={styles.touchText}>JOIN</Text></TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
