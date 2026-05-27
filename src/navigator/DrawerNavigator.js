import { Image, StyleSheet, Text, View, useWindowDimensions  } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import 'react-native-gesture-handler';
import Stack from '../navigator/drawernavigatior/StackNavigator';
import CustomeDrawer from '../navigator/drawernavigatior/Customdrawernavigtor';
import { useNavigation } from '@react-navigation/native';
import Discover from '../../src/screens/SearchScreen';
import Order from '../../src/screens/OrderScreen';
import Profile from '../../src/screens/ProfileScreen';
// import Settings from '../navigator/drawernavigatior/Settings';
// import Support from '../navigator/drawernavigatior/Support';
// import About from '../navigator/drawernavigatior/Aboutus';
const Drawer = createDrawerNavigator();
const DrawerNavigation = () => {
    const navigate = useNavigation();
     const dimensions = useWindowDimensions();
  return (
    
       <Drawer.Navigator drawerContent={(props)=> <CustomeDrawer {...props}/>} screenOptions={{headerShown:false}}>
        <Drawer.Screen name='Home Screen' component={Stack} options={{
            headerShown:false,     
           drawerType: dimensions.width >= 768 ? 'permanent' : 'front',
           drawerIcon: ()=>(
                <Image source={require("../Assests/home.png")}/>
            )
        }} />
        <Drawer.Screen name='Discover' component={Discover} options={{
            drawerIcon: ()=>(
                <Image source={require("../Assests/search.png")}/>
            )
        }}/>
        <Drawer.Screen name='My Order' component={Order} options={{
            drawerIcon: ()=>(
                <Image source={require("../Assests/order.png")}/>
            )
        }}/>
        <Drawer.Screen name='My Profile' component={Profile}
        options={{
            drawerIcon: ()=>(
                <Image source={require("../Assests/profile.png")}/>
            )
        }}
        />
       </Drawer.Navigator>

  )
}

export default DrawerNavigation

const styles = StyleSheet.create({})