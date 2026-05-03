import { Profanity, ProfanityOptions } from "@2toad/profanity";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

const profanity = new Profanity(new ProfanityOptions());

export default function HomeScreen() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const checkText = () => {
    if (profanity.exists(text)) {
      setResult("⚠️ Inappropriate language detected!");
    } else {
      setResult("✅ Message approved.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profanity Filter</Text>

      <TextInput
        style={styles.input}
        placeholder="Type a message..."
        placeholderTextColor="#aaa"
        value={text}
        onChangeText={setText}
        multiline
      />

      <Button title="Check Text" onPress={checkText} />

      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#000",
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    minHeight: 100,
    marginBottom: 15,
    color: "#000",
    backgroundColor: "#fff",
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    textAlign: "center",
    color: "#000",
  },
});
