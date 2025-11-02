import { ImageBackground, StyleSheet, View } from "react-native";

export default function Background({ children }) {
  return (
    <ImageBackground
      source={require("../assets/BackgroundPic.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>{children}</View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
});
