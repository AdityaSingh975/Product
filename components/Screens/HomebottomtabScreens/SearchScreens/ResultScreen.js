import React from 'react';
import { View, Text } from 'react-native';

export default function ResultScreen({ route }) {
  const { query } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20 }}>Results for: {query}</Text>
    </View>
  );
}