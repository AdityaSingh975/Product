// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
//   Image,
//   TextInput,
//   TouchableOpacity,
// } from 'react-native';
// import React from 'react';
// import { useNavigation } from '@react-navigation/native';
// import Search1 from '../../Screens/HomebottomtabScreens/SearchScreens/screen1';

// const SearchScreen = ({navigation}) => {

//   return (
//     <View style={styles.container}>
     
//         <View style={styles.header}>
//          <TouchableOpacity  onPress={()=>navigation.openDrawer()}>
//            <Image source={require('../../Assests/Drawersidebar.png')} />
//          </TouchableOpacity>
//           <Text style={styles.headertext}>Discover</Text>
//           <View style={styles.notify}>
//             <Image source={require('../../Assests/Notification.png')} />
//             <Text style={styles.notifytext}>0</Text>
//           </View>
//         </View>
//         {/* search bar */}
//         <View style={styles.searchcontainer}>
//          <View style={styles.searchheader}>
//          <TouchableOpacity onPress={()=>navigation.navigate('Search1')}>
//             <Image
//             source={require('../../Assests/search.png')}
//             style={styles.searchimg}
//           />
//          </TouchableOpacity>
//           <TextInput placeholder="Search"
//           placeholderTextColor={"#969494"}
//           style={styles.inputtext}
//           />
           
//          </View>
//           <View style={styles.sidebar}>
//             <Image source={require('../../Assests/Filter_big.png')} style={styles.sidebarimg}/>
//           </View>
//         </View>
     
//  <ScrollView>

//         {/* box  */}
//         <View style={styles.boxcontainer}>
//           <View style={styles.boxhead}>
//             <View style={styles.imgbox}>
//               <Image source={require('../../Assests/image51.png')} style={styles.imgsize}/>
//             </View>
//           </View>
//         </View>
//         <View style={styles.boxcontainer1}>
//           <View style={styles.boxhead1}>
//             <View style={styles.imgbox1}>
//               <Image source={require('../../Assests/Mask1Group.png')} style={styles.imgsize1}/>
//             </View>
//           </View>
//         </View>
//         <View style={styles.boxcontainer}>
//           <View style={styles.boxhead}>
//             <View style={styles.imgbox}>
//               <Image source={require('../../Assests/shoes2.png')} style={styles.imgsize2}/>
//             </View>
//           </View>
//         </View>
//         <View style={styles.boxcontainer}>
//           <View style={styles.boxhead}>
//             <View style={styles.imgbox}>
//               <Image source={require('../../Assests/MaskGrou.png')} style={styles.imgsize3}/>
//             </View>
//           </View>
//         </View>
//         <View style={styles.boxcontainer}>
//           <View style={styles.boxhead}>
//             <View style={styles.imgbox}>
//               <Image source={require('../../Assests/MaskGrou.png')} style={styles.imgsize3}/>
//             </View>
//           </View>
//         </View>
//         <View style={styles.boxcontainer}>
//           <View style={styles.boxhead}>
//             <View style={styles.imgbox}>
//               <Image source={require('../../Assests/MaskGrou.png')} style={styles.imgsize3}/>
//             </View>
//           </View>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default SearchScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginLeft: 20,
//     marginRight: 20,
//     marginTop: 20,
//   },
//   notifytext: {
//     position: 'absolute',
//     marginLeft: 14,
//     color: 'red',
//   },
//   headertext: {
//     fontSize: 30,
//     fontWeight: 'bold',
//     color: 'black',
//   },
//   searchcontainer:{
//     flexDirection:"row",
//     justifyContent:"space-between",
//     marginTop:20,
//     marginLeft:30,
//     marginRight:30,
//     alignItems:"center",
//     padding:10,
//   },
//   searchheader:{
//     flexDirection:"row",
//     alignItems:"center",
//     shadowOpacity:0.5,
//     elevation:10,
//     backgroundColor:"#ffff",
//     height:45,
//     width:250,
//     borderRadius:30,
//   },
//   searchimg:{
//     marginLeft:20,
//     height:30,
//   },
//   inputtext:{
//     marginLeft:10,
//     fontSize:18,
//     fontWeight:"bold",
//     color:'black'
//   },
//   sidebar:{
//      shadowOpacity:0.5,
//     elevation:10,
//     backgroundColor:"#ffff",
//     height:45,
//     width:50,
//     alignItems:"center",
//     justifyContent:"center",
//       borderRadius:15,
//       marginLeft:10
//   },
//   boxcontainer:{
//     height:128,
//     width:'auto',
//     backgroundColor:"#9b9595",
//     marginLeft:25,
//     marginRight:25,
//     marginTop:20,
//     borderRadius:10,
//   },
//   boxhead:{
//      height:110,
//     width:110,
//     backgroundColor:"#f1d7d7",
//     borderRadius:70,
//     alignItems:"center",
//     justifyContent:"center",
//     marginLeft:195
//   },
//   imgbox:{
//     height:80,
//     width:80,
//     backgroundColor:"#dadada",
//     borderRadius:30,
//     alignItems:"center",
//     justifyContent:"center",
//   },
//   imgsize:{
//     marginTop:16,
//     height:128,
// width:105,
// marginLeft:10
//   },
//   boxcontainer1:{
//     height:128,
//     width:'auto',
//     backgroundColor:"#9b9595",
//     marginLeft:25,
//     marginRight:25,
//     marginTop:20,
//     borderRadius:10,
//   },
//   boxhead1:{
//      height:110,
//     width:110,
//     backgroundColor:"#f1d7d7",
//     borderRadius:70,
//     alignItems:"center",
//     justifyContent:"center",
//     marginLeft:195
//   },
//   imgbox1:{
//     height:80,
//     width:80,
//     backgroundColor:"#dadada",
//     borderRadius:30,
//     alignItems:"center",
//     justifyContent:"center",
//   },
//   imgsize1:{
//     marginTop:8,
//     height:128,
// width:180,
// marginLeft:-60
//   },
//   imgsize2:{
//     marginTop:8,
//     height:128,
// width:100,
// marginLeft:-10
//   },
//   imgsize3:{
//     marginTop:20,
//     height:128,
// width:100,
// marginLeft:-15
//   },
// });
// src/screens/SearchScreen.js
import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;

    navigation.navigate("Results", {
      searchQuery: query,
    });
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search dresses..."
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />

      <Button title="Search" onPress={handleSearch} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
});