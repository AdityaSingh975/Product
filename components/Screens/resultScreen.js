// src/screens/ResultsScreen.js
import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { products } from "../../components/data/product";

export default function ResultsScreen({ route }) {
 const searchQuery = route?.params?.searchQuery || "";

  const filtered = products.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Found {filtered.length} results
      </Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>${item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50 },
  title: { fontSize: 18, marginBottom: 10 },
  card: {
    padding: 15,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 10,
  },
});