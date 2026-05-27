import { StyleSheet, Text, View,FlatList,Image } from 'react-native'
import React from 'react'
import data from '../data/product';
const SimilarProduct = () => {
  return (
    <View style={{flex:1}}>
       <FlatList
            data={data}
            horizontal
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View
                style={{
                  marginBottom: 30,
                  marginLeft: 20,
                  marginRight: 20,
                }}
              >
                <View
                  style={{
                    marginTop: 50,
                    width: 120,
                    height: 120,
                    backgroundColor: 'skyblue',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 40,
                  }}
                >
                  <Image
                    source={item.image}
                    style={{
                      borderRadius: 15,
                      marginLeft: 20,
                      marginRight: 20,
                    }}
                  />
                </View>
                <Text>{item.name}</Text>
                <Text>{item.price}</Text>
              </View>
            )}
          />
    </View>
  )
}

export default SimilarProduct

const styles = StyleSheet.create({})