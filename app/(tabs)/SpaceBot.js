// App.js
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: '🌌 Welcome to SpaceBot! Ask me anything about the universe.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔹 Replace with your valid Gemini API key (Generative Language API enabled)
  const GEMINI_API_KEY = "AIzaSyCghF27kHc6qSkp8NmU-m485012tP5uULw";

  // Use the new supported model
  const MODEL = "gemini-2.5-pro"; // You can change to gemini-2.5-flash for cheaper/faster

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: newMessages.map(m => ({
              role: m.role === 'user' ? 'user' : 'model',
              parts: [{ text: m.text }]
            }))
          })
        }
      );

      const data = await response.json();
      console.log("Gemini API Response:", data); // 🔹 See the full API reply in console

      if (data.error) {
        throw new Error(data.error.message);
      }

      const botReply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "✨ The cosmos is silent right now...";

      setMessages([...newMessages, { role: 'bot', text: botReply }]);
    } catch (error) {
      console.error("Error fetching Gemini API:", error);
      setMessages([
        ...newMessages,
        { role: 'bot', text: "🚀 Oops! Signal lost in deep space." }
      ]);
    }
    setLoading(false);
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.header}>Nova</Text>

        {/* Input Bar */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask about the universe..."
            placeholderTextColor="#aaa"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="rocket-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView
          style={styles.chatContainer}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {messages.map((msg, index) => (
            <View
              key={index}
              style={[
                styles.message,
                msg.role === 'user' ? styles.userMessage : styles.botMessage
              ]}
            >
              <Text style={styles.messageText}>{msg.text}</Text>
            </View>
          ))}
          {loading && (
            <Text style={styles.loadingText}>🪐 Calculating cosmic wisdom...</Text>
          )}
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  header: {
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingTop: 35,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  chatContainer: { flex: 1, padding: 10 },
  message: {
    padding: 12,
    marginVertical: 5,
    borderRadius: 15,
    maxWidth: '80%',
  },
  userMessage: {
    backgroundColor: 'rgba(0, 162, 255, 0.8)',
    alignSelf: 'flex-end',
  },
  botMessage: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignSelf: 'flex-start',
  },
  messageText: { color: '#fff', fontSize: 16 },
  loadingText: {
    color: '#bbb',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#fff',
    paddingHorizontal: 15,
    borderRadius: 25,
    height: 45,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#00a2ff',
    padding: 10,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
