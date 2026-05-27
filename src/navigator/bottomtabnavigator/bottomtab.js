import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../../screens/HomeScreen'
import SearchScreen from '../../screens/SearchScreen'
import OrderScreen from '../../screens/OrderScreen'
import ProfileScreen from '../../screens/ProfileScreen'


const Tab = createBottomTabNavigator();
const BottomTabNavigation = () => {
  return (
    <Tab.Navigator screenOptions={{
      
         headerShown: false,                  // hide header if you want
    tabBarActiveTintColor: 'blue',       // color of selected icon & label
    tabBarInactiveTintColor: 'gray',     // color of unselected icon & label
    tabBarStyle: {
      backgroundColor: '#ffffff',           // background color of tab bar
      height: 80,                         // optional: tab bar height
      paddingBottom: 10,                  // optional: bottom padding
    },
    // tabBarShowLabel:false
    }} >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          
          headerShown: false,
          tabBarIcon: ({size}) => (
            <Image
              source={require('../../Assests/home.png' )}
              style={{height:size,width:size}}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({size}) => (
            <Image source={require('../../Assests/search.png')} style={{height:size, width:size}}/>
          ),
        }}
      />
      <Tab.Screen
        name="Order"
        component={OrderScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({size}) => (
            <Image source={require('../../Assests/order.png')}
            style={{height:size,width:size}}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({size}) => (
            <Image source={require('../../Assests/profile.png')}
            style={{height:size,width:size}}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
export default BottomTabNavigation;

const styles = StyleSheet.create({});
