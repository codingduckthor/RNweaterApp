import { View, Text, Image, StyleSheet } from "react-native";

export default function WeatherCard({ weather }) {
  const { main, weather: details, wind } = weather;
  const icon = details[0]?.icon;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weather.name}</Text>
      <Image
        source={{ uri: `https://openweathermap.org/img/wn/${icon}@2x.png` }}
        style={styles.icon}
      />
      <Text style={styles.temp}>{Math.round(main.temp)}°C</Text>
      <Text style={styles.description}>{details[0].description}</Text>

      <View style={styles.extraInfo}>
        <Text>Humidity: {main.humidity}%</Text>
        <Text>Wind: {wind.speed} m/s</Text>
        <Text>
          Min: {Math.round(main.temp_min)}° / Max: {Math.round(main.temp_max)}°
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  city: {
    fontSize: 24,
    fontWeight: "bold",
  },
  icon: {
    width: 100,
    height: 100,
  },
  temp: {
    fontSize: 40,
    fontWeight: "bold",
  },
  description: {
    fontSize: 18,
    textTransform: "capitalize",
    marginBottom: 10,
  },
  extraInfo: {
    alignItems: "center",
    gap: 5,
  },
});
