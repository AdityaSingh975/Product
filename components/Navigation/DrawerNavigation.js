import { Image, StyleSheet  } from 'react-native'
import React from 'react'
import {createDrawerNavigator} from '@react-navigation/drawer';
// import DrawerHome from '../Navigation/DrawerScreens/DrawerHome.js'
import Home from '../Screens/HomebottomtabScreens/Home.js'
import Search from '../Screens/HomebottomtabScreens/SearchScreen.js';
import Order from '../Screens/HomebottomtabScreens/OrderScreen.js';
import CustomDrawer from '../Navigation/othersnav.js'
import BottomTabNavigation from '../Navigation/BottomTabNavigation.js';
const Drawer = createDrawerNavigator();


const DrawerNavigation = () => {
  return (
   <Drawer.Navigator
   drawerContent={(props) => <CustomDrawer {...props} />} screenOptions={{
    headerShown:false
   }} >
      <Drawer.Screen name='Main' component={BottomTabNavigation}/>
     {/* <Drawer.Screen name='Home' component={Home}/>
     <Drawer.Screen name='Serch' component={Search}/>
     <Drawer.Screen name='Order' component={Order}/> */}
     
   </Drawer.Navigator>
  )
}

export default DrawerNavigation

const styles = StyleSheet.create({})