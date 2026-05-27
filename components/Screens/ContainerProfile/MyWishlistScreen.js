import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Allitems from '../WishListScreens/AllitemsScreens.js';
import BoardsScreen from '../WishListScreens/BoardsScreen.js';
const Toptab = createMaterialTopTabNavigator();
const MyWishlistScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../Assests/Drawersidebar.png')} />
        <Text style={styles.headertext}>My Wishlist</Text>
        <View style={styles.notify}>
          <Image source={require('../../Assests/Notification.png')} />
          <Text style={styles.notifytext}>0</Text>
        </View>
      </View>
      <Toptab.Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: 'white',
            marginLeft: 20,
            marginRight: 20,
            marginTop: 20,
            borderWidth: 1,
          },
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'black',
          tabBarIndicatorStyle: {
            backgroundColor: 'black',
            height: '100%',
          },
        }}
      >
        <Toptab.Screen name="All items" component={Allitems} />
        <Toptab.Screen name="Boards" component={BoardsScreen} />
      </Toptab.Navigator> 
    
    </View>
  );
};

export default MyWishlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
  },
  notifytext: {
    position: 'absolute',
    marginLeft: 14,
    color: 'red',
  },
  headertext: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
  },
});
