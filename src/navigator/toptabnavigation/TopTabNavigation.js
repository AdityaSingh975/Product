import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
// import Allitems from '../Screens/WishListScreens/AllitemsScreens.js';
// import Boards from '../Screens/WishListScreens/BoardsScreen.js';
import Pending from '../../screens/orderScreens/PendingScreen.js';
import Delivered from '../../screens/orderScreens/DeliverScreen.js';
import Cancelled from '../../screens/orderScreens/CancelledScreen.js';
const TopTab = createMaterialTopTabNavigator();
const TopTabNavigation = () => {
  return (
    <TopTab.Navigator
      screenOptions={{
        tabBarStyle: {
          marginTop: 20,
          backgroundColor: '#c0c0c0',
        },
        tabBarIndicatorStyle: {
          backgroundColor: 'transparent',
        },
        // tabBarScrollEnabled: true,
      }}
    >
      <TopTab.Screen
        name="Pending"
        component={Pending}
        options={{
          tabBarLabel: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#242323' : '#ccc',
                borderRadius: 20,
                width: 90,
                height: 30,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 13 }}>Pending</Text>
            </View>
          ),
        }}
      />
      <TopTab.Screen
        name="Delivered"
        component={Delivered}
        options={{
          tabBarLabel: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#242323' : '#ccc',
                borderRadius: 20,
                width: 90,
                height: 30,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 13 }}>Delivered</Text>
            </View>
          ),
        }}
      />
      <TopTab.Screen
        name="Cancelled"
        component={Cancelled}
        options={{
          tabBarLabel: ({ focused }) => (
            <View
              style={{
                backgroundColor: focused ? '#242323' : '#ccc',
                borderRadius: 20,
                paddingHorizontal: 15,
                paddingVertical: 5,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 13 }}>Cancelled</Text>
            </View>
          ),
        }}
      />
    </TopTab.Navigator>
  );
};

export default TopTabNavigation;

const styles = StyleSheet.create({});
