import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";

type ApodData = {
  title: string;
  date: string;
  url: string;
  explanation: string;
  media_type: string;
};

export default function App() {
  const [apodData, setApodData] = useState<ApodData | null>(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = "aAGtoxASoqpwBd9TNAqHutTnthvGvQXRAnjwY7rO"; // Replace with your NASA API key
  const API_URL = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => {
        setApodData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching NASA data", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text>Loading NASA Data...</Text>
      </View>
    );
  }

  if (!apodData) {
    return (
      <View style={styles.center}>
        <Text>Error loading data</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{apodData.title}</Text>
      <Text style={styles.date}>{apodData.date}</Text>
      {apodData.media_type === "image" ? (
        <Image source={{ uri: apodData.url }} style={styles.image} />
      ) : (
        <Text style={styles.error}>Today's APOD is not an image.</Text>
      )}
      <View style = {styles.desccontainer}>
        <Text style={styles.description}>{apodData.explanation}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    paddingTop: 40,
    alignItems: "center",
    backgroundColor: "#000",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "yellow",
    textAlign: "center",
  },
  date: {
    fontSize: 14,
    color: "red",
    marginVertical: 8,
  },
  image: {
    width: "100%",
    height: 300,
    resizeMode: "contain",
    borderRadius: 10,
    marginVertical: 10,
  },
  description: {
    fontSize: 16,
    color: "white",
    textAlign: "justify",
    marginTop: 10,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  error: {
    color: "red",
    fontSize: 16,
  },
  desccontainer: {
  backgroundColor: "#1E1E1E", // dark grey for contrast
  padding: 12,
  borderRadius: 8,
  marginTop: 10,
  shadowColor: "white",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.5,
  shadowRadius: 4,
  elevation: 5, // Android shadow
}

});
