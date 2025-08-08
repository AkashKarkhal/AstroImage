import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  View,
  Text,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import axios from 'axios';

const planetDetails = [
  {
    name: 'Sun',
    type: 'Star',
    distance: '149.6 million km',
    diameter: '1.39 million km',
    orbitalPeriod: '—',
    fact: 'The Sun accounts for about 99.86% of the total mass of the Solar System.'
  },
  {
    name: 'Mercury',
    type: 'Planet',
    distance: '77 million km',
    diameter: '4,879 km',
    orbitalPeriod: '88 Earth days',
    fact: 'Mercury has no atmosphere to retain heat, so temperatures vary wildly.'
  },
  {
    name: 'Venus',
    type: 'Planet',
    distance: '261 million km',
    diameter: '12,104 km',
    orbitalPeriod: '225 Earth days',
    fact: 'Venus spins backwards compared to most planets.'
  },
  {
    name: 'Earth',
    type: 'Planet',
    distance: '0 km (We live here)',
    diameter: '12,742 km',
    orbitalPeriod: '365.25 days',
    fact: 'Earth is the only known planet with life.'
  },
  {
    name: 'Moon',
    type: 'Moon',
    distance: '384,400 km',
    diameter: '3,474 km',
    orbitalPeriod: '27.3 days',
    fact: 'The Moon is drifting away from Earth at about 3.8 cm per year.'
  },
  {
    name: 'Mars',
    type: 'Planet',
    distance: '225 million km',
    diameter: '6,779 km',
    orbitalPeriod: '687 Earth days',
    fact: 'Mars has the tallest volcano in the solar system: Olympus Mons.'
  },
  {
    name: 'Jupiter',
    type: 'Planet',
    distance: '778 million km',
    diameter: '139,820 km',
    orbitalPeriod: '12 Earth years',
    fact: 'Jupiter has a Great Red Spot, a giant storm that has lasted for centuries.'
  },
  {
    name: 'Saturn',
    type: 'Planet',
    distance: '1.4 billion km',
    diameter: '116,460 km',
    orbitalPeriod: '29 Earth years',
    fact: 'Saturn’s rings are made mostly of ice particles.'
  },
  {
    name: 'Uranus',
    type: 'Planet',
    distance: '2.9 billion km',
    diameter: '50,724 km',
    orbitalPeriod: '84 Earth years',
    fact: 'Uranus rotates on its side compared to other planets.'
  },
  {
    name: 'Neptune',
    type: 'Planet',
    distance: '4.5 billion km',
    diameter: '49,244 km',
    orbitalPeriod: '165 Earth years',
    fact: 'Neptune has the fastest winds in the solar system.'
  }
];

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const list = [];
      for (const body of planetDetails) {
        let imageUrl = null;
        try {
          const resp = await axios.get(
            `https://images-api.nasa.gov/search?q=${encodeURIComponent(body.name)}&media_type=image`
          );
          const items = resp.data.collection?.items;
          if (items && items.length > 0) {
            imageUrl = items[0].links[0].href;
          }
        } catch (err) {
          console.error(`Error fetching image for ${body.name}`, err);
        }
        list.push({ ...body, imageUrl });
      }
      setData(list);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#FFD700" />
        <Text style={styles.loadingText}>Loading planetary data...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
    <Text style = {styles.heading}>All Planets Details</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imageUrl ? (
              <Image source={{ uri: item.imageUrl }} style={styles.image} />
            ) : (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>No Image</Text>
              </View>
            )}
            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.info}>Type: {item.type}</Text>
              <Text style={styles.info}>Distance from Earth: {item.distance}</Text>
              <Text style={styles.info}>Diameter: {item.diameter}</Text>
              <Text style={styles.info}>Orbital Period: {item.orbitalPeriod}</Text>
              <Text style={styles.fact}>💡 {item.fact}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B0B0B", paddingTop:30 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0B0B0B"
  },
  loadingText: { marginTop: 12, color: "#FFF", fontSize: 16 },
  list: { padding: 16 },
  card: {
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.3)"
  },
  image: { width: "100%", height: 200 },
  placeholder: {
    width: "100%",
    height: 200,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#333"
  },
  placeholderText: { color: "#888", fontSize: 16 },
  details: { padding: 14 },
  name: {
    color: "#FFD700",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6
  },
  info: {
    color: "#CCC",
    fontSize: 14,
    marginBottom: 2
  },
  fact: {
    color: "#FFF",
    fontSize: 14,
    marginTop: 8,
    fontStyle: "italic"
  },
  heading:{
    color:"white",
    fontSize:20,
    fontWeight:"bold",
    marginHorizontal:20,
    marginTop:20,
  },
});
