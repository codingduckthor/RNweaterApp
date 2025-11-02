import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Background from "../components/Background";

const API_KEY = "d10da269ecc72324abf49f78f31d636c";

export default function SearchScreen() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setWeather(null);
        setLoading(false);
        return;
      }

      setWeather(data);

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();
      setForecast(forecastData.list.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Background>
      <TextInput
        placeholder="Enter city name"
        placeholderTextColor="#ccc"
        style={styles.input}
        value={city}
        onChangeText={setCity}
      />
      <TouchableOpacity style={styles.button} onPress={fetchWeather}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#fff"
          style={{ marginTop: 20 }}
        />
      )}

      {weather && (
        <View style={styles.weatherBox}>
          <Text style={styles.city}>{weather.name}</Text>
          <Image
            source={{
              uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`,
            }}
            style={styles.icon}
          />
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°</Text>
          <Text style={styles.desc}>{weather.weather[0].description}</Text>
          <Text style={styles.details}>
            H: {Math.round(weather.main.temp_max)}° L:{" "}
            {Math.round(weather.main.temp_min)}° | 💧 {weather.main.humidity}%
          </Text>
        </View>
      )}

      {forecast.length > 0 && (
        <FlatList
          data={forecast}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.forecastCard}>
              <Text style={styles.forecastTime}>
                {new Date(item.dt * 1000).getHours()}:00
              </Text>
              <Image
                source={{
                  uri: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
                }}
                style={styles.forecastIcon}
              />
              <Text style={styles.forecastTemp}>
                {Math.round(item.main.temp)}°
              </Text>
            </View>
          )}
          style={{ marginTop: 20 }}
        />
      )}
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 60,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
    width: "80%",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    alignSelf: "center",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#0066cc",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 30,
    width: "40%",
    alignSelf: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  weatherBox: {
    alignItems: "center",
    marginTop: 30,
  },
  city: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "600",
  },
  icon: {
    width: 130,
    height: 130,
  },
  temp: {
    color: "#fff",
    fontSize: 64,
    fontWeight: "200",
  },
  desc: {
    color: "#ddd",
    fontSize: 18,
    textTransform: "capitalize",
  },
  details: {
    color: "#ccc",
    marginTop: 5,
  },
  forecastCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 10,
    padding: 12,
    alignItems: "center",
    marginHorizontal: 6,
  },
  forecastTime: {
    color: "#fff",
  },
  forecastIcon: {
    width: 50,
    height: 50,
  },
  forecastTemp: {
    color: "#fff",
    fontSize: 18,
    marginTop: 5,
  },
});
