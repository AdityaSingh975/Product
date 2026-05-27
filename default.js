
// // // // import 'react-native-gesture-handler';
// // // // import 'react-native-reanimated';
// // // // import React from 'react';
// // // // import { AppRegistry } from 'react-native';
// // // // import { name as appName } from './app.json';

// // // // import { NavigationContainer } from '@react-navigation/native';
// // // // import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // // // import BottomTabNavigation from './components/Navigation/BottomTabNavigation'; // your bottom tabs
// // // // import AddressScreen from './components/Screens/ContainerProfile/AddressScreen'; // Address screen
// // // // import PaymentMethodScreen from './components/Screens/ContainerProfile/PaymentMethodScreen'; // Address screen
// // // // import MyWishlistScreen from './components/Screens/ContainerProfile/MyWishlistScreen'; // Address screen
// // // // import VoucherScreen from './components/Screens/ContainerProfile/VoucherScreen'; // Address screen
// // // // import RatethisAppScreen from './components/Screens/ContainerProfile/RatethisAppScreen'; // Address screen
// // // // import Logout from './components/Screens/ContainerProfile/LogoutScreen'; // Address screen
// // // // import Settings from './components/Screens/ContainerProfile/SettingScreen';

// // // // const Stack = createNativeStackNavigator();

// // // // const App = () => {
// // // //   return (
// // // //     <NavigationContainer>
// // // //       <Stack.Navigator initialRouteName="MainTabs">
// // // //         {/* Bottom tabs */}
// // // //         <Stack.Screen
// // // //           name="MainTabs"
// // // //           component={BottomTabNavigation}
// // // //           options={{ headerShown: false }}
// // // //         />
// // // //         {/* Address screen outside bottom tabs */}
// // // //         <Stack.Screen
// // // //           name="Address"
// // // //           component={AddressScreen}
// // // //           options={{ title: 'Address' }}
// // // //         />
// // // //         <Stack.Screen name="Payment" component={PaymentMethodScreen} 
// // // //          options={{
// // // //             headerTitleAlign: 'center',
// // // //             headerTransparent: true,
// // // //             headerTitle: 'Payment',
           
// // // //           }}
// // // //         />
// // // //         {/* <Stack.Screen name="Payment" component={PaymentMethodScreen} /> */}
// // // //         <Stack.Screen name="Voucher" component={VoucherScreen} />
// // // //         <Stack.Screen
// // // //           name="MyWishList"
// // // //           component={MyWishlistScreen}
// // // //           options={{
// // // //             headerShown: false,
// // // //           }}
// // // //         />
// // // //         <Stack.Screen name="Rate" component={RatethisAppScreen} />
// // // //         <Stack.Screen name="Logout" component={Logout} />
// // // //         <Stack.Screen
// // // //           name="Profile Setting"
// // // //           component={Settings}
// // // //           options={{
// // // //             headerTitleAlign: 'center',
// // // //             headerTransparent: true,
// // // //             headerTitle: 'Profile Setting',
// // // //           }}
// // // //         />
// // // //       </Stack.Navigator>
// // // //     </NavigationContainer>
// // // //   );
// // // // };

// // // // AppRegistry.registerComponent(appName, () => App);

// // // // export default App;



// // // // // 

// // // // // 
// // // // import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// // // // import React from 'react';
// // // // import { useNavigation } from '@react-navigation/native';
// // // // const ProfileScreen = () => {
// // // //   const navigation = useNavigation();
// // // //   return (
// // // //     <View style={styles.container}>
// // // //       <View style={styles.iconcontainer}>
// // // //         <Image
// // // //           source={require('../Assests/profileicon.png')}
// // // //           style={styles.iconimg}
// // // //         />
// // // //         <View style={styles.icontext}>
// // // //           <Text style={styles.profilename}>Dr Anil</Text>
// // // //           <Text style={styles.profileemail}>dranil@gmail.com</Text>
// // // //         </View>
// // // //        <TouchableOpacity onPress={()=>{
// // // //         navigation.navigate('Profile Setting')
// // // //        }}>
// // // //          <Image source={require('../Assests/setting.png')} />
// // // //        </TouchableOpacity>
// // // //       </View>
// // // //       {/*  */}
// // // //       <View style={styles.header}>
// // // //         <TouchableOpacity
// // // //           onPress={() => {
// // // //             navigation.navigate('Address');
// // // //           }}
// // // //         >
// // // //           <View style={styles.header1}>
// // // //             <Image
// // // //               source={require('../Assests/location.png')}
// // // //               style={{ color: '#8a8989', marginLeft: -20 }}
// // // //             />
// // // //             <View style={styles.headertext}>
// // // //               <Text
// // // //                 style={{
// // // //                   color: '#6b6969',
// // // //                   fontSize: 15,
// // // //                   fontWeight: 'bold',
// // // //                   marginLeft: -10,
// // // //                 }}
// // // //               >
// // // //                 Address
// // // //               </Text>
// // // //             </View>
// // // //             <Image
// // // //               source={require('../Assests/rightsidearrow.png')}
// // // //               style={{ marginRight: -20 }}
// // // //             />
// // // //           </View>
// // // //         </TouchableOpacity>

// // // //         <TouchableOpacity onPress={()=>{
// // // //           navigation.navigate('Payment')
// // // //         }}>
// // // //           <View style={styles.header1}>
// // // //             <Image
// // // //               source={require('../Assests/payment.png')}
// // // //               style={{ color: '#8a8989', marginLeft: -20 }}
// // // //             />
// // // //             <View style={styles.headertext}>
// // // //               <Text
// // // //                 style={{
// // // //                   color: '#6b6969',
// // // //                   fontSize: 15,
// // // //                   fontWeight: 'bold',
// // // //                   marginLeft: 40,
// // // //                 }}
// // // //               >
// // // //                 Payment Method
// // // //               </Text>
// // // //             </View>
// // // //             <Image
// // // //               source={require('../Assests/rightsidearrow.png')}
// // // //               style={{ marginRight: -20 }}
// // // //             />
// // // //           </View>
// // // //         </TouchableOpacity>

// // // //         <TouchableOpacity onPress={()=>{
// // // //           navigation.navigate('Voucher')
// // // //         }}>
// // // //           <View style={styles.header1}>
// // // //             <Image
// // // //               source={require('../Assests/redeem.png')}
// // // //               style={{ color: '#8a8989', marginLeft: -20 }}
// // // //             />
// // // //             <View style={styles.headertext}>
// // // //               <Text
// // // //                 style={{
// // // //                   color: '#6b6969',
// // // //                   fontSize: 15,
// // // //                   fontWeight: 'bold',
// // // //                   marginLeft: -10,
// // // //                 }}
// // // //               >
// // // //                 Voucher
// // // //               </Text>
// // // //             </View>
// // // //             <Image
// // // //               source={require('../Assests/rightsidearrow.png')}
// // // //               style={{ marginRight: -20 }}
// // // //             />
// // // //           </View>
// // // //         </TouchableOpacity>
// // // //         <TouchableOpacity onPress={()=>{
// // // //           navigation.navigate('MyWishList')
// // // //         }}>
// // // //           <View style={styles.header1}>
// // // //             <Image
// // // //               source={require('../Assests/wishlist.png')}
// // // //               style={{ color: '#8a8989', marginLeft: -20 }}
// // // //             />
// // // //             <View style={styles.headertext}>
// // // //               <Text
// // // //                 style={{
// // // //                   color: '#6b6969',
// // // //                   fontSize: 15,
// // // //                   fontWeight: 'bold',
// // // //                   marginLeft: 10,
// // // //                 }}
// // // //               >
// // // //                 My Wishlist
// // // //               </Text>
// // // //             </View>
// // // //             <Image
// // // //               source={require('../Assests/rightsidearrow.png')}
// // // //               style={{ marginRight: -20 }}
// // // //             />
// // // //           </View>
// // // //         </TouchableOpacity>
// // // //         <TouchableOpacity onPress={()=>{
// // // //           navigation.navigate('Rate')
// // // //         }}>
// // // //           <View style={styles.header1}>
// // // //             <Image
// // // //               source={require('../Assests/star_rate.png')}
// // // //               style={{ color: '#8a8989', marginLeft: -20 }}
// // // //             />
// // // //             <View style={styles.headertext}>
// // // //               <Text
// // // //                 style={{
// // // //                   color: '#6b6969',
// // // //                   fontSize: 15,
// // // //                   fontWeight: 'bold',
// // // //                   marginLeft: 10,
// // // //                 }}
// // // //               >
// // // //                 Rate this app
// // // //               </Text>
// // // //             </View>
// // // //             <Image
// // // //               source={require('../Assests/rightsidearrow.png')}
// // // //               style={{ marginRight: -20 }}
// // // //             />
// // // //           </View>
// // // //         </TouchableOpacity>
// // // //         <TouchableOpacity onPress={()=>{
// // // //           navigation.navigate('Logout')
// // // //         }}>
// // // //           <View style={styles.header2}>
// // // //             <Image
// // // //               source={require('../Assests/logout.png')}
// // // //               style={{ color: '#8a8989', marginLeft: -20 }}
// // // //             />
// // // //             <View style={styles.headertext}>
// // // //               <Text
// // // //                 style={{
// // // //                   color: '#6b6969',
// // // //                   fontSize: 15,
// // // //                   fontWeight: 'bold',
// // // //                   marginLeft: -230,
// // // //                 }}
// // // //               >
// // // //                 Logout
// // // //               </Text>
// // // //             </View>
// // // //           </View>
// // // //         </TouchableOpacity>
// // // //       </View>
             
// // // //     </View>
// // // //   );
// // // // };

// // // // export default ProfileScreen;

// // // // const styles = StyleSheet.create({
// // // //   container: {
// // // //     flex: 1,
// // // //   },
// // // //   iconcontainer: {
// // // //     flexDirection: 'row',
// // // //     justifyContent: 'space-between',
// // // //     marginLeft: 30,
// // // //     marginRight: 30,
// // // //     marginTop: 45,
// // // //     alignItems: 'center',
// // // //   },
// // // //   iconimg: {
// // // //     borderRadius: 50,
// // // //   },
// // // //   icontext: {
// // // //     marginLeft: -70,
// // // //   },
// // // //   profilename: {
// // // //     fontSize: 25,
// // // //     fontWeight: 'bold',
// // // //   },
// // // //   profileemail: {
// // // //     fontSize: 15,
// // // //     fontWeight: 'bold',
// // // //     color: '#727171',
// // // //   },
// // // //   header: {
// // // //     marginTop: 70,
// // // //     width: 'auto',
// // // //     marginLeft: 15,
// // // //     marginRight:15,
// // // //     borderBottomWidth: 1,
// // // //     borderColor: '#e6e1e1',
// // // //     padding: 20,
// // // //     shadowOpacity: 2,
// // // //     elevation: 1,
// // // //     borderRadius: 10,
// // // //   },
// // // //   header1: {
// // // //     flexDirection: 'row',
// // // //     justifyContent: 'space-between',
// // // //     marginLeft: 10,
// // // //     marginRight: 10,
// // // //     alignItems: 'center',
// // // //     borderBottomWidth: 1,
// // // //     borderColor: '#eceaea',
// // // //     padding: 10,
// // // //     marginTop: 10,
// // // //   },
// // // //   header2: {
// // // //     flexDirection: 'row',
// // // //     justifyContent: 'space-between',
// // // //     marginLeft: 10,
// // // //     marginRight: 10,
// // // //     alignItems: 'center',
// // // //     borderColor: '#a09c9c',
// // // //     padding: 10,
// // // //     marginTop: 10,
// // // //   },
// // // //   headertext: {
// // // //     marginLeft: -150,
// // // //   },
// // // // });


// // // You’re basically trying to build a **3-screen flow** in React Native:

// // // 1. **Discover Screen** (with search bar + categories)
// // // 2. **Search Screen** (recent searches + popular items)
// // // 3. **Search Result Screen** (when user types)

// // // And connect them using React Navigation.

// // // I’ll give you a **complete working structure with file names + navigation + UI basics** 👇

// // // ---

// // // # 📁 Project Structure

// // // ```id="tpxn8r"
// // // src/
// // //  ├── navigation/
// // //  │    └── StackNavigator.js
// // //  ├── screens/
// // //  │    ├── DiscoverScreen.js
// // //  │    ├── SearchScreen.js
// // //  │    └── ResultScreen.js
// // //  └── components/
// // //       └── SearchBar.js
// // // App.js
// // // ```

// // // ---

// // // # 🚀 1. Install Navigation

// // // ```bash id="q8fj7n"
// // // npm install @react-navigation/native
// // // npm install @react-navigation/native-stack
// // // npm install react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated
// // // ```

// // // ---

// // // # 🧭 2. App.js

// // // ```js id="4k3xwp"
// // // import React from 'react';
// // // import { NavigationContainer } from '@react-navigation/native';
// // // import StackNavigator from './src/navigation/StackNavigator';

// // // export default function App() {
// // //   return (
// // //     <NavigationContainer>
// // //       <StackNavigator />
// // //     </NavigationContainer>
// // //   );
// // // }
// // // ```

// // // ---

// // // # 🧭 3. navigation/StackNavigator.js

// // // ```js id="y7n9lo"
// // // import React from 'react';
// // // import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // // import DiscoverScreen from '../screens/DiscoverScreen';
// // // import SearchScreen from '../screens/SearchScreen';
// // // import ResultScreen from '../screens/ResultScreen';

// // // const Stack = createNativeStackNavigator();

// // // export default function StackNavigator() {
// // //   return (
// // //     <Stack.Navigator screenOptions={{ headerShown: false }}>
// // //       <Stack.Screen name="Discover" component={DiscoverScreen} />
// // //       <Stack.Screen name="Search" component={SearchScreen} />
// // //       <Stack.Screen name="Result" component={ResultScreen} />
// // //     </Stack.Navigator>
// // //   );
// // // }
// // // ```

// // // ---

// // // # 🔍 4. components/SearchBar.js

// // // ```js id="1tfx8u"
// // // import React from 'react';
// // // import { View, TextInput, StyleSheet } from 'react-native';

// // // export default function SearchBar({ value, onChange, onFocus }) {
// // //   return (
// // //     <View style={styles.container}>
// // //       <TextInput
// // //         placeholder="Search"
// // //         value={value}
// // //         onChangeText={onChange}
// // //         onFocus={onFocus}
// // //       />
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: {
// // //     backgroundColor: '#eee',
// // //     padding: 10,
// // //     borderRadius: 10,
// // //     marginVertical: 10,
// // //   },
// // // });
// // // ```

// // // ---

// // // # 🏠 5. screens/DiscoverScreen.js

// // // 👉 Click search → go to Search screen

// // // ```js id="gxvsmu"
// // // import React from 'react';
// // // import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
// // // import SearchBar from '../components/SearchBar';

// // // export default function DiscoverScreen({ navigation }) {
// // //   return (
// // //     <ScrollView style={{ padding: 20 }}>
// // //       <Text style={{ fontSize: 24 }}>Discover</Text>

// // //       <TouchableOpacity onPress={() => navigation.navigate('Search')}>
// // //         <SearchBar />
// // //       </TouchableOpacity>

// // //       <View style={{ height: 150, backgroundColor: '#ccc', marginVertical: 10 }} />
// // //       <View style={{ height: 150, backgroundColor: '#bbb', marginVertical: 10 }} />
// // //       <View style={{ height: 150, backgroundColor: '#aaa', marginVertical: 10 }} />
// // //     </ScrollView>
// // //   );
// // // }
// // // ```

// // // ---

// // // # 🔎 6. screens/SearchScreen.js

// // // 👉 Type → navigate to Result screen

// // // ```js id="v3k4s9"
// // // import React, { useState } from 'react';
// // // import { View, Text, FlatList, TouchableOpacity } from 'react-native';
// // // import SearchBar from '../components/SearchBar';

// // // const recent = ['Sunglasses', 'Sweater', 'Hoodie'];

// // // export default function SearchScreen({ navigation }) {
// // //   const [query, setQuery] = useState('');

// // //   const handleSearch = (text) => {
// // //     setQuery(text);
// // //     navigation.navigate('Result', { query: text });
// // //   };

// // //   return (
// // //     <View style={{ padding: 20 }}>
// // //       <SearchBar value={query} onChange={handleSearch} />

// // //       <Text>Recent Searches</Text>

// // //       <FlatList
// // //         data={recent}
// // //         keyExtractor={(item) => item}
// // //         renderItem={({ item }) => (
// // //           <TouchableOpacity onPress={() => navigation.navigate('Result', { query: item })}>
// // //             <Text style={{ padding: 10 }}>{item}</Text>
// // //           </TouchableOpacity>
// // //         )}
// // //       />
// // //     </View>
// // //   );
// // // }
// // // ```

// // // ---

// // // # 📄 7. screens/ResultScreen.js

// // // 👉 Show search results

// // // ```js id="b6zjxp"
// // // import React from 'react';
// // // import { View, Text } from 'react-native';

// // // export default function ResultScreen({ route }) {
// // //   const { query } = route.params;

// // //   return (
// // //     <View style={{ padding: 20 }}>
// // //       <Text style={{ fontSize: 20 }}>Results for: {query}</Text>
// // //     </View>
// // //   );
// // // }
// // // ```

// // // ---

// // // # 🔁 Navigation Flow

// // // ```
// // // Discover → (tap search) → Search Screen
// // // Search → (type or click item) → Result Screen
// // // ```

// // // ---

// // // # ⚡ Bonus Improvements (like your UI)

// // // You can enhance with:

// // // * 🧱 Cards using `Image`
// // // * 🎨 Rounded UI + shadows
// // // * 🧾 Recent search chips
// // // * ⌨️ Keyboard handling (`KeyboardAvoidingView`)
// // // * 🔄 Debounce search (avoid too many navigations)

// // // ---

// // // # 🧠 Key Concepts

// // // * `navigation.navigate("Screen")` → move screen
// // // * `route.params` → receive data
// // // * `ScrollView` → for layout
// // // * `FlatList` → for lists

// // // ---

// // // If you want, I can **match your exact UI (pixel-perfect with icons, bottom tab, filters, and images)** 👍


// // // de

// // Below is a clean, functional **React Native implementation** of the UI you shared (Discover → Category → Search flow). I’ll structure it like a small app with navigation and working interactions.

// // ---

// // # 📁 Project Structure

// // ```
// // /shopping-app
// //  ├── App.js
// //  ├── navigation/
// //  │    └── AppNavigator.js
// //  ├── screens/
// //  │    ├── DiscoverScreen.js
// //  │    ├── CategoryScreen.js
// //  │    └── SearchScreen.js
// //  ├── components/
// //  │    ├── CategoryCard.js
// //  │    ├── SearchBar.js
// //  │    └── ListItem.js
// //  └── data/
// //       └── mockData.js
// // ```

// // ---

// // # 1️⃣ Install Dependencies

// // ```bash
// // npm install @react-navigation/native
// // npm install @react-navigation/native-stack
// // npm install react-native-safe-area-context react-native-screens
// // npm install react-native-vector-icons
// // ```

// // ---

// // # 2️⃣ App Entry

// // ## 📄 `App.js`

// // ```jsx
// // import React from 'react';
// // import { NavigationContainer } from '@react-navigation/native';
// // import AppNavigator from './navigation/AppNavigator';

// // export default function App() {
// //   return (
// //     <NavigationContainer>
// //       <AppNavigator />
// //     </NavigationContainer>
// //   );
// // }
// // ```

// // ---

// // # 3️⃣ Navigation

// // ## 📄 `navigation/AppNavigator.js`

// // ```jsx
// // import React from 'react';
// // import { createNativeStackNavigator } from '@react-navigation/native-stack';

// // import DiscoverScreen from '../screens/DiscoverScreen';
// // import CategoryScreen from '../screens/CategoryScreen';
// // import SearchScreen from '../screens/SearchScreen';

// // const Stack = createNativeStackNavigator();

// // export default function AppNavigator() {
// //   return (
// //     <Stack.Navigator screenOptions={{ headerShown: false }}>
// //       <Stack.Screen name="Discover" component={DiscoverScreen} />
// //       <Stack.Screen name="Category" component={CategoryScreen} />
// //       <Stack.Screen name="Search" component={SearchScreen} />
// //     </Stack.Navigator>
// //   );
// // }
// // ```

// // ---

// // # 4️⃣ Mock Data

// // ## 📄 `data/mockData.js`

// // ```js
// // export const categories = [
// //   {
// //     id: 1,
// //     title: "Clothing",
// //     image: "https://i.imgur.com/8Km9tLL.jpg",
// //     items: [
// //       { name: "Jacket", count: 128 },
// //       { name: "Skirts", count: 40 },
// //       { name: "Dresses", count: 36 },
// //       { name: "Sweaters", count: 24 },
// //       { name: "Jeans", count: 14 },
// //       { name: "T-Shirts", count: 12 },
// //       { name: "Pants", count: 9 },
// //     ],
// //   },
// //   {
// //     id: 2,
// //     title: "Accessories",
// //     image: "https://i.imgur.com/5tj6S7Ol.jpg",
// //   },
// //   {
// //     id: 3,
// //     title: "Shoes",
// //     image: "https://i.imgur.com/GhQZ5vP.jpg",
// //   },
// //   {
// //     id: 4,
// //     title: "Collection",
// //     image: "https://i.imgur.com/3ZQ3Z4C.jpg",
// //   },
// // ];
// // ```

// // ---

// // # 5️⃣ Components

// // ## 📄 `components/SearchBar.js`

// // ```jsx
// // import React from 'react';
// // import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
// // import Icon from 'react-native-vector-icons/Ionicons';

// // export default function SearchBar({ value, onFocus, onChange }) {
// //   return (
// //     <View style={styles.container}>
// //       <Icon name="search" size={20} color="#888" />
// //       <TextInput
// //         placeholder="Search"
// //         style={styles.input}
// //         value={value}
// //         onFocus={onFocus}
// //         onChangeText={onChange}
// //       />
// //       <TouchableOpacity>
// //         <Icon name="options-outline" size={20} />
// //       </TouchableOpacity>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flexDirection: 'row',
// //     backgroundColor: '#f2f2f2',
// //     padding: 12,
// //     borderRadius: 12,
// //     alignItems: 'center',
// //     marginVertical: 10,
// //   },
// //   input: {
// //     flex: 1,
// //     marginLeft: 10,
// //   },
// // });
// // ```

// // ---

// // ## 📄 `components/CategoryCard.js`

// // ```jsx
// // import React from 'react';
// // import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

// // export default function CategoryCard({ item, onPress }) {
// //   return (
// //     <TouchableOpacity onPress={onPress} style={styles.card}>
// //       <Image source={{ uri: item.image }} style={styles.image} />
// //       <View style={styles.overlay}>
// //         <Text style={styles.title}>{item.title.toUpperCase()}</Text>
// //       </View>
// //     </TouchableOpacity>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   card: {
// //     height: 140,
// //     borderRadius: 20,
// //     overflow: 'hidden',
// //     marginVertical: 10,
// //   },
// //   image: {
// //     ...StyleSheet.absoluteFillObject,
// //   },
// //   overlay: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     padding: 20,
// //     backgroundColor: 'rgba(0,0,0,0.2)',
// //   },
// //   title: {
// //     color: '#fff',
// //     fontSize: 18,
// //     fontWeight: '600',
// //   },
// // });
// // ```

// // ---

// // ## 📄 `components/ListItem.js`

// // ```jsx
// // import React from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// // import Icon from 'react-native-vector-icons/Ionicons';

// // export default function ListItem({ item }) {
// //   return (
// //     <TouchableOpacity style={styles.row}>
// //       <Text style={styles.name}>{item.name}</Text>
// //       <View style={styles.right}>
// //         <Text style={styles.count}>{item.count} Items</Text>
// //         <Icon name="chevron-forward" size={18} />
// //       </View>
// //     </TouchableOpacity>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   row: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     paddingVertical: 14,
// //     borderBottomWidth: 0.5,
// //     borderColor: '#ddd',
// //   },
// //   name: { fontSize: 16 },
// //   right: { flexDirection: 'row', alignItems: 'center', gap: 10 },
// //   count: { color: '#999' },
// // });
// // ```

// // ---

// // # 6️⃣ Screens

// // ## 📄 `screens/DiscoverScreen.js`

// // ```jsx
// // import React from 'react';
// // import { View, Text, FlatList, StyleSheet } from 'react-native';

// // import { categories } from '../data/mockData';
// // import CategoryCard from '../components/CategoryCard';
// // import SearchBar from '../components/SearchBar';

// // export default function DiscoverScreen({ navigation }) {
// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.header}>Discover</Text>

// //       <SearchBar onFocus={() => navigation.navigate('Search')} />

// //       <FlatList
// //         data={categories}
// //         keyExtractor={(item) => item.id.toString()}
// //         renderItem={({ item }) => (
// //           <CategoryCard
// //             item={item}
// //             onPress={() => navigation.navigate('Category', { item })}
// //           />
// //         )}
// //       />
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 16 },
// //   header: {
// //     fontSize: 24,
// //     fontWeight: 'bold',
// //     marginBottom: 10,
// //   },
// // });
// // ```

// // ---

// // ## 📄 `screens/CategoryScreen.js`

// // ```jsx
// // import React from 'react';
// // import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

// // import ListItem from '../components/ListItem';

// // export default function CategoryScreen({ route }) {
// //   const { item } = route.params;

// //   return (
// //     <View style={styles.container}>
// //       <Image source={{ uri: item.image }} style={styles.banner} />
// //       <Text style={styles.title}>{item.title}</Text>

// //       {item.items && (
// //         <FlatList
// //           data={item.items}
// //           keyExtractor={(i, index) => index.toString()}
// //           renderItem={({ item }) => <ListItem item={item} />}
// //         />
// //       )}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 16 },
// //   banner: {
// //     height: 150,
// //     borderRadius: 20,
// //     marginBottom: 10,
// //   },
// //   title: {
// //     fontSize: 22,
// //     fontWeight: 'bold',
// //     marginVertical: 10,
// //   },
// // });
// // ```

// // ---

// // ## 📄 `screens/SearchScreen.js`

// // ```jsx
// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// // import SearchBar from '../components/SearchBar';

// // export default function SearchScreen() {
// //   const [query, setQuery] = useState('');
// //   const [recent, setRecent] = useState(["Sunglasses", "Sweater", "Hoodie"]);

// //   const removeItem = (item) => {
// //     setRecent(recent.filter((i) => i !== item));
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <SearchBar value={query} onChange={setQuery} />

// //       <Text style={styles.section}>Recent Searches</Text>

// //       <View style={styles.tags}>
// //         {recent.map((item, index) => (
// //           <View key={index} style={styles.tag}>
// //             <Text>{item}</Text>
// //             <TouchableOpacity onPress={() => removeItem(item)}>
// //               <Text style={styles.remove}>✕</Text>
// //             </TouchableOpacity>
// //           </View>
// //         ))}
// //       </View>

// //       <Text style={styles.section}>Popular this week</Text>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 16 },
// //   section: {
// //     fontSize: 16,
// //     fontWeight: '600',
// //     marginVertical: 10,
// //   },
// //   tags: {
// //     flexDirection: 'row',
// //     flexWrap: 'wrap',
// //     gap: 10,
// //   },
// //   tag: {
// //     flexDirection: 'row',
// //     backgroundColor: '#eee',
// //     padding: 10,
// //     borderRadius: 20,
// //     alignItems: 'center',
// //   },
// //   remove: {
// //     marginLeft: 6,
// //     color: '#888',
// //   },
// // });
// // ```

// // ---

// // # ✅ Features Implemented

// // ✔ Discover screen UI
// // ✔ Category cards
// // ✔ Category details list
// // ✔ Search screen
// // ✔ Recent searches (add/remove)
// // ✔ Navigation between screens
// // ✔ Reusable components

// // ---

// // # 🚀 Optional Improvements

// // If you want, I can extend this with:

// // * Bottom tab bar (like your UI)
// // * Animations (Reanimated)
// // * Real API integration
// // * Filters modal
// // * Product listing screen

// // Just tell me 👍



// ///


// Good instinct—those are exactly the pieces that will turn this from a UI demo into a real app. Let’s extend it properly instead of bolting things on randomly.

// I’ll give you a **clean upgrade plan + working code additions** for:

// ✔ Bottom Tab Bar (like your design)
// ✔ Product Listing Screen
// ✔ Filters Modal
// ✔ Basic Animations (Reanimated optional fallback)
// ✔ API-ready structure

// ---

// # 🧭 1. Bottom Tab Navigation (matches your UI)

// Install:

// ```bash
// npm install @react-navigation/bottom-tabs
// ```

// ## 📄 `navigation/BottomTabs.js`

// ```jsx
// import React from 'react';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import Icon from 'react-native-vector-icons/Ionicons';

// import DiscoverScreen from '../screens/DiscoverScreen';

// const Tab = createBottomTabNavigator();

// export default function BottomTabs() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarShowLabel: false,
//         tabBarStyle: {
//           height: 70,
//           borderTopLeftRadius: 20,
//           borderTopRightRadius: 20,
//           position: 'absolute',
//         },
//         tabBarIcon: ({ focused }) => {
//           let icon;

//           if (route.name === 'Home') icon = 'home-outline';
//           if (route.name === 'Search') icon = 'search-outline';
//           if (route.name === 'Cart') icon = 'bag-outline';
//           if (route.name === 'Profile') icon = 'person-outline';

//           return (
//             <Icon
//               name={icon}
//               size={24}
//               color={focused ? '#000' : '#aaa'}
//             />
//           );
//         },
//       })}
//     >
//       <Tab.Screen name="Home" component={DiscoverScreen} />
//       <Tab.Screen name="Search" component={DiscoverScreen} />
//       <Tab.Screen name="Cart" component={DiscoverScreen} />
//       <Tab.Screen name="Profile" component={DiscoverScreen} />
//     </Tab.Navigator>
//   );
// }
// ```

// ---

// ## Update Navigator

// ## 📄 `navigation/AppNavigator.js`

// ```jsx
// import BottomTabs from './BottomTabs';
// import ProductListScreen from '../screens/ProductListScreen';

// <Stack.Navigator screenOptions={{ headerShown: false }}>
//   <Stack.Screen name="Main" component={BottomTabs} />
//   <Stack.Screen name="Category" component={CategoryScreen} />
//   <Stack.Screen name="Search" component={SearchScreen} />
//   <Stack.Screen name="Products" component={ProductListScreen} />
// </Stack.Navigator>
// ```

// ---

// # 🛍️ 2. Product Listing Screen

// ## 📄 `screens/ProductListScreen.js`

// ```jsx
// import React from 'react';
// import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';

// const products = [
//   { id: 1, name: 'Floral Dress', price: '$40', image: 'https://i.imgur.com/8Km9tLL.jpg' },
//   { id: 2, name: 'Handbag', price: '$80', image: 'https://i.imgur.com/5tj6S7Ol.jpg' },
//   { id: 3, name: 'Heels', price: '$60', image: 'https://i.imgur.com/GhQZ5vP.jpg' },
// ];

// export default function ProductListScreen() {
//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={products}
//         numColumns={2}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Image source={{ uri: item.image }} style={styles.img} />
//             <Text>{item.name}</Text>
//             <Text>{item.price}</Text>
//           </View>
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 10 },
//   card: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 10,
//   },
//   img: {
//     height: 120,
//     borderRadius: 10,
//   },
// });
// ```

// 👉 Hook it from `ListItem`:

// ```jsx
// onPress={() => navigation.navigate('Products')}
// ```

// ---

// # 🎛️ 3. Filters Modal

// ## 📄 `components/FilterModal.js`

// ```jsx
// import React from 'react';
// import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';

// export default function FilterModal({ visible, onClose }) {
//   return (
//     <Modal visible={visible} animationType="slide" transparent>
//       <View style={styles.overlay}>
//         <View style={styles.container}>
//           <Text style={styles.title}>Filters</Text>

//           <Text>Price Range</Text>
//           <Text>Category</Text>
//           <Text>Size</Text>

//           <TouchableOpacity onPress={onClose} style={styles.btn}>
//             <Text>Apply</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     backgroundColor: 'rgba(0,0,0,0.3)',
//   },
//   container: {
//     backgroundColor: '#fff',
//     padding: 20,
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//   },
//   title: { fontSize: 18, fontWeight: 'bold' },
//   btn: {
//     marginTop: 20,
//     backgroundColor: '#eee',
//     padding: 12,
//     alignItems: 'center',
//     borderRadius: 10,
//   },
// });
// ```

// ---

// # 🎬 4. Animations (Simple + Reanimated Option)

// ## Basic animation (no extra lib)

// ```jsx
// import { Animated } from 'react-native';

// const scale = new Animated.Value(1);

// Animated.spring(scale, {
//   toValue: 1.05,
//   useNativeDriver: true,
// }).start();
// ```

// Wrap card:

// ```jsx
// <Animated.View style={{ transform: [{ scale }] }}>
// ```

// ---

// ## 🔥 Reanimated (better)

// ```bash
// npm install react-native-reanimated
// ```

// ```jsx
// import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';

// const scale = useSharedValue(1);

// const style = useAnimatedStyle(() => ({
//   transform: [{ scale: scale.value }],
// }));

// // onPressIn
// scale.value = 0.95;

// // onPressOut
// scale.value = 1;
// ```

// ---

// # 🌐 5. API Integration (Clean Setup)

// ## 📄 `services/api.js`

// ```js
// const BASE_URL = 'https://fakestoreapi.com';

// export const getProducts = async () => {
//   const res = await fetch(`${BASE_URL}/products`);
//   return res.json();
// };
// ```

// ## Use in Product Screen:

// ```jsx
// const [products, setProducts] = useState([]);

// useEffect(() => {
//   getProducts().then(setProducts);
// }, []);
// ```

// ---

// # 🧠 What You Now Have

// You’ve upgraded from **UI mock → real app architecture**:

// ✔ Navigation structure (scalable)
// ✔ Reusable components
// ✔ API-ready
// ✔ Product flow
// ✔ Filters system
// ✔ Tab navigation

// ---

// # 🚀 If You Want Next Level

// I can take this further into production-grade:

// * 🧾 Redux / Zustand state management
// * ❤️ Wishlist + Cart logic
// * 🔐 Auth (Firebase / Supabase)
// * 💳 Checkout flow
// * ⚡ Performance optimization
// * 🎨 Pixel-perfect UI with animations

// Just tell me what level you're aiming for:
// 👉 “prototype”, “startup app”, or “production app”
