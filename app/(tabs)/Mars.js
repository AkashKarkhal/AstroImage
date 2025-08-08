import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  StatusBar,
  Platform,
} from "react-native";
import axios from "axios";

const { width } = Dimensions.get("window");
const IMAGE_HEIGHT = 260;
const CARD_HORIZONTAL_PADDING = 20;

export default function MarsWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = "aAGtoxASoqpwBd9TNAqHutTnthvGvQXRAnjwY7rO";
  const API_URL = `https://api.nasa.gov/insight_weather/?api_key=${API_KEY}&feedtype=json&ver=1.0`;

  // Local Mars image
  const marsImageLocal = require("../../assets/images/mangal.jpg"); // put your mars.jpg in /assets

  useEffect(() => {
    let mounted = true;
    axios
      .get(API_URL)
      .then((res) => {
        if (!mounted) return;
        const data = res.data;
        const keys = data.sol_keys || [];
        if (keys.length === 0) {
          setWeather(null);
        } else {
          const latestSol = keys[keys.length - 1];
          setWeather({ sol: latestSol, ...data[latestSol] });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching Mars weather:", err);
        setLoading(false);
        setWeather(null);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, styles.center]}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color="#FFD700" />
        <Text style={styles.loadingText}>Fetching Mars Weather...</Text>
      </SafeAreaView>
    );
  }

  if (!weather) {
    return (
      <SafeAreaView style={[styles.safe, styles.center]}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.emptyText}>No weather data available</Text>
      </SafeAreaView>
    );
  }

  const temp = weather.AT?.av;
  const wind = weather.HWS?.av;
  const press = weather.PRE?.av;
  const solDate = weather.First_UTC ? weather.First_UTC.split("T")[0] : "";

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* IMAGE */}
        <View style={styles.imageWrapper}>
          <Image source={marsImageLocal} style={styles.marsImage} />
        </View>

        {/* HEADER CARD */}
        <View style={styles.headerCard}>
          <Text style={styles.headerTitle}>Mars Weather</Text>
          <Text style={styles.subHeader}>Sol {weather.sol}</Text>
          <Text style={styles.date}>{solDate}</Text>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          <View style={styles.statCircle}>
            <Text style={styles.statValue}>
              {temp !== undefined && temp !== null ? `${temp.toFixed(1)}°C` : "N/A"}
            </Text>
            <Text style={styles.statLabel}>Temp</Text>
          </View>

          <View style={styles.statCircle}>
            <Text style={styles.statValue}>
              {wind !== undefined && wind !== null ? `${wind.toFixed(1)} m/s` : "N/A"}
            </Text>
            <Text style={styles.statLabel}>Wind</Text>
          </View>

          <View style={styles.statCircle}>
            <Text style={styles.statValue}>
              {press !== undefined && press !== null ? `${press.toFixed(1)} Pa` : "N/A"}
            </Text>
            <Text style={styles.statLabel}>Pressure</Text>
          </View>
        </View>

        {/* INFO */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Data provided by NASA's InSight Mars Lander. Measurements are averages for the given Sol
            and may vary due to Martian weather patterns.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#000000ff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: CARD_HORIZONTAL_PADDING,
    alignItems: "center",
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#fff",
    marginTop: 12,
    fontSize: 15,
  },
  emptyText: {
    color: "#fff",
    fontSize: 16,
  },

  imageWrapper: {
    width: width - CARD_HORIZONTAL_PADDING * 2,
    height: IMAGE_HEIGHT,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 18,
    alignSelf: "center",
  },
  marsImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  headerCard: {
    width: "100%",
    backgroundColor: "#0F1113",
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.18)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: Platform.OS === "ios" ? 0.18 : 0.1,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 22,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFD700",
    letterSpacing: 0.4,
  },
  subHeader: {
    fontSize: 16,
    color: "#FFF",
    marginTop: 6,
  },
  date: {
    fontSize: 13,
    color: "#A6A6A6",
    marginTop: 4,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "100%",
    marginBottom: 22,
  },
  statCircle: {
    width: (width - CARD_HORIZONTAL_PADDING * 2 - 40) / 3,
    aspectRatio: 1,
    borderRadius: 999,
    backgroundColor: "#0E0F11",
    borderWidth: 2,
    borderColor: "#FFD700",
    justifyContent: "center",
    alignItems: "center",
    padding: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: Platform.OS === "ios" ? 0.14 : 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFD700",
    textAlign: "center",
  },
  statLabel: {
    fontSize: 12,
    color: "#E6E6E6",
    marginTop: 6,
  },

  infoBox: {
    width: "100%",
    backgroundColor: "#0D0E10",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  infoText: {
    color: "#BFC3C8",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
});
