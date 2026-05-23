import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import SearchBar from '../components/SearchBar';

export default function DiscoverScreen({ navigation }) {
  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 24 }}>Discover</Text>

      <TouchableOpacity onPress={() => navigation.navigate('Search')}>
        <SearchBar />
      </TouchableOpacity>

      <View style={{ height: 150, backgroundColor: '#ccc', marginVertical: 10 }} />
      <View style={{ height: 150, backgroundColor: '#bbb', marginVertical: 10 }} />
      <View style={{ height: 150, backgroundColor: '#aaa', marginVertical: 10 }} />
    </ScrollView>
  );
}