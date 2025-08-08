import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView
} from "react-native";
import axios from "axios";

export default function NaturalEventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://eonet.gsfc.nasa.gov/api/v3/events/geojson?status=open&limit=10")
      .then((res) => {
        const feat = res.data.features || [];
        const list = feat.map((f, index) => ({
          id: `${f.id}_${index}`, // Ensure unique key
          title: f.properties.title,
          date: f.properties.date.split("T")[0],
          categories: f.properties.categories
            .map((c) => c.title)
            .join(", ")
        }));
        setEvents(list);
      })
      .catch((err) => console.error("EONET fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FFD700" />
        <Text style={styles.loadingText}>Loading events...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
    <Text style = {styles.heading}> Natural Events...</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>
              {item.categories}
            </Text>
            <Text style={styles.date}>📅 {item.date}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No active events found.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0B0B",
    paddingTop:30,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0B0B0B",
  },
  loadingText: { marginTop: 12, color: "#FFF", fontSize: 16 },
  list: { padding: 16 },
  card: {
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.25)",
    shadowColor: "#FFD700",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3
  },
  title: {
    color: "#FFD700",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    color: "#CCC",
    fontSize: 14,
    marginBottom: 8,
  },
  date: {
    color: "#A0CFFF",
    fontSize: 14,
    fontStyle: "italic",
  },
  emptyText: {
    color: "#FFF",
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
  heading:{
    color:"white",
    fontSize:20,
    fontWeight:"bold",
    marginHorizontal:15,
    marginTop:20,
    fontStyle:"italic"
  }
});
