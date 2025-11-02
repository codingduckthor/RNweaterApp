import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Background from "../components/Background";

export default function HomeScreen({ navigation }) {
  return (
    <Background>
      <View style={styles.container}>
        <Text style={styles.title}>Weather App</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Search")}
        >
          <Text style={styles.buttonText}>Search City</Text>
        </TouchableOpacity>
      </View>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 36,
    color: "#fff",
    marginBottom: 30,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#0066cc",
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
  },
});
