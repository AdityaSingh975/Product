import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function SearchBar({ value, onChange, onFocus }) {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search"
        value={value}
        onChangeText={onChange}
        onFocus={onFocus}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
  },
});