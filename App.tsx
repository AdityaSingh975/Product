<<<<<<< HEAD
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
=======
import 'react-native-reanimated';
import { AppRegistry } from 'react-native';
import {name as appName} from './app.json';
AppRegistry.registerComponent(appName, ()=>App);
import 'react-native-gesture-handler';
import { StyleSheet, Text, View } from 'react-native'
import Verify from './components/VerificationScreens/WelcomeScreen.js'
import Intro from './components/VerificationScreens/Into1Screen.js'
import Intro1 from './components/VerificationScreens/Into2Screen.js'
import Intro3 from './components/VerificationScreens/Into3Screen.js'
import Login from './components/VerificationScreens/LoginScreen.js'
import Signup from './components/VerificationScreens/SignUpScreen.js'
import Forgot from './components/VerificationScreens/ForgotPassScreen.js'

import BottomTab from './components/Navigation/BottomTabNavigation.js'
import Main from './components/Navigation/DrawerNavigation.js'

//search screens
import Search1 from './components/Screens/HomebottomtabScreens/SearchScreens/screen1.js'

import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
const Stack  = createNativeStackNavigator();
const App = () => {
  return (
 <NavigationContainer>
  <Stack.Navigator initialRouteName='SignUp'>
    <Stack.Screen name='firstScreen' component={Verify} options={{headerShown:false}}/>
    <Stack.Screen name='Intro' component={Intro} options={{headerShown:false}}/>
    <Stack.Screen name='Intro1' component={Intro1} options={{headerShown:false}}/>
    <Stack.Screen name='Intro3' component={Intro3} options={{headerShown:false}}/>
    <Stack.Screen name='Login' component={Login}     options={{
      headerShown:false
    }}/>
    <Stack.Screen name='SignUp' component={Signup}  
    options={{
      headerShown:false
    }}
 
    />  
     <Stack.Screen name='Forgot' component={Forgot}   options={{
      headerShown:false
    }}/>
    <Stack.Screen name='Bottom' component={BottomTab} options={{
      headerShown:false
    }}/>
    <Stack.Screen name='Main' component={Main}/>
    <Stack.Screen name='Search1' component={Search1} options={{
      headerTitle:"",
      // headerShown:false
    }}/>
  </Stack.Navigator>
 </NavigationContainer>
>>>>>>> 105e300122ba66bce839e5236f448f33a6ac4fe1
  )
}

export default App
<<<<<<< HEAD
=======

const styles = StyleSheet.create({})

// // App.js
// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

// import SearchScreen from "./components/Screens/resultScreen";
// import ResultsScreen from "./components/Screens/HomebottomtabScreens/SearchScreen";

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         <Stack.Screen name="Search" component={SearchScreen} />
//         <Stack.Screen name="Results" component={ResultsScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
>>>>>>> 105e300122ba66bce839e5236f448f33a6ac4fe1
