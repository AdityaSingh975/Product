import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import {name as appName} from './app.json';
AppRegistry.registerComponent(appName, () => App);
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from "@react-navigation/native";
import Drawer from './src/navigator/DrawerNavigator';
const App = () => {
  return (
     <NavigationContainer>
   <Drawer/>
    </NavigationContainer>
  )
}

export default App
