
// // {/* 

// // {/* 

// // // src/screens/ResultsScreen.js
// // import React from "react";
// // import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";
// // import { products } from "../data/product"

// // export default function ResultsScreen({ route }) {
// //  const searchQuery = route?.params?.searchQuery || "";

// //   const filtered = products.filter(item =>
// //     item.name.toLowerCase().includes(searchQuery.toLowerCase())
// //   );

// //   return (
// //     <View style={styles.container}>
// //       <View style={{flexDirection:'row', alignItems:"center"}}>
// //         <TouchableOpacity onPress={()=>}>
// //         <Image source={require('../Assests/lefticoncover.png')}  style={{
// //             marginLeft: 10,
// //             borderRadius: 30,
// //             borderColor: '#fff',
// //             elevation: 10,
// //             backgroundColor: '#fff',
// //             padding: 15,
// //           }}/>
// //       </TouchableOpacity>
// //       <Text style={{marginLeft:10}}>Dresses</Text>
// //       </View>


// //       {/* <Text style={styles.title}>
// //         Found {filtered.length} results
// //       </Text> */}

// //       {/* <FlatList
// //         data={filtered}
// //         keyExtractor={(item) => item.id.toString()}
// //         renderItem={({ item }) => (
// //           <View style={styles.card}>
// //             <Text>{item.name}</Text>
// //             <Text>${item.price}</Text>
// //           </View>
// //         )}
// //       /> */}
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { padding: 20 },
// //   title: { fontSize: 18, marginBottom: 10 },
// //   card: {
// //     padding: 15,
// //     borderWidth: 1,
// //     marginBottom: 10,
// //     borderRadius: 10,
// //   },
// // }); */} */}









// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   Image,
//   TouchableOpacity,
// } from 'react-native';

// import products from '../../src/data/product';

// const FoundResults = ({ navigation }) => {
//   const renderItem = ({ item }) => (
//     <View style={styles.card}>
      
//       {/* Image + Heart */}
//       {/* <View>
//         <Image source={item.image} style={styles.image} />
        
//         <TouchableOpacity style={styles.heart}>
//           <Text style={{ color: 'red' }}>❤</Text>
//         </TouchableOpacity>
//       </View> */}

//       {/* Info */}
//       <Text style={styles.name}>{item.name}</Text>

//       <View style={styles.priceRow}>
//         <Text style={styles.price}>{item.price}</Text>
//         <Text style={styles.discount}>{item.discount}</Text>
//       </View>

//       <Text style={styles.rating}>⭐⭐⭐⭐☆ (64)</Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>

//       {/* Header */}
//       <Text style={styles.title}>Dresses</Text>

//       {/* Results + Filter */}
//       <View style={styles.topRow}>
//         <Text style={styles.resultText}>
//           Found {'\n'}152 Results
//         </Text>

//         <TouchableOpacity style={styles.filterBtn}>
//           <Text>Filter ▼</Text>
//         </TouchableOpacity>
//       </View>

//       {/* FlatList Grid */}
//       <FlatList
//         data={products}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderItem}
//         numColumns={2}
//         showsVerticalScrollIndicator={false}
//       />

//     </View>
//   );
// };

// export default FoundResults;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//     paddingHorizontal: 10,
//   },

//   title: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginTop: 20,
//   },

//   topRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 20,
//     alignItems: 'center',
//   },

//   resultText: {
//     fontSize: 22,
//     fontWeight: 'bold',
//   },

//   filterBtn: {
//     borderWidth: 1,
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 20,
//     backgroundColor: '#fff',
//   },

//   card: {
//     flex: 1,
//     margin: 8,
//   },

//   image: {
//     width: '100%',
//     height: 180,
//     borderRadius: 12,
//   },

//   heart: {
//     position: 'absolute',
//     top: 10,
//     right: 10,
//     backgroundColor: '#fff',
//     padding: 6,
//     borderRadius: 20,
//   },

//   name: {
//     marginTop: 8,
//     fontSize: 14,
//   },

//   priceRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },

//   price: {
//     fontWeight: 'bold',
//   },

//   discount: {
//     textDecorationLine: 'line-through',
//     color: 'gray',
//   },

//   rating: {
//     color: 'green',
//     fontSize: 12,
//     marginTop: 4,
//   },
// });


















// ////


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';

const FullProduct = () => {

  // ================= STATE =================
  const [selectedColor, setSelectedColor] = useState('#000');
  const [selectedSize, setSelectedSize] = useState('L');

  // ================= FUNCTIONS =================
  const selectColor = (color) => {
    setSelectedColor(color);
  };

  const selectSize = (size) => {
    setSelectedSize(size);
  };

  // ================= DATA =================
  const colors = ['#e8c5ab', '#000', '#ef6b6b'];
  const sizes = ['S', 'M', 'L'];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* COLOR + SIZE TITLE */}
        <View style={styles.rowBetween}>
          <Text style={styles.heading}>Color</Text>
          <Text style={styles.heading}>Size</Text>
        </View>

        {/* COLOR + SIZE BUTTONS */}
        <View style={styles.rowBetween}>

          {/* COLORS */}
          <View style={styles.colorContainer}>
            {
            colors.map((color, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => selectColor(color)}
                style={[
                  styles.colorBox,
                  { backgroundColor: color },
                  selectedColor === color && styles.activeColor,
                ]}
              />
            ))}
          </View>

          {/* SIZES */}
          <View style={styles.sizeContainer}>
            {sizes.map((size, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => selectSize(size)}
                style={[
                  styles.sizeBox,
                  selectedSize === size && styles.activeSize,
                ]}
              >
                <Text
                  style={[
                    styles.sizeText,
                    selectedSize === size && styles.activeSizeText,
                  ]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>
    </ScrollView>
  );
};

export default FullProduct;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  imageContainer: {
    alignItems: 'center',
    marginTop: 40,
  },

  productImage: {
    width: 250,
    height: 350,
    resizeMode: 'contain',
  },

  bottomContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    marginTop: 20,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },

  price: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#000',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 20,
  },

  star: {
    color: '#4f8f7c',
    fontSize: 20,
  },

  ratingText: {
    marginLeft: 10,
    color: '#777',
  },

  heading: {
    fontSize: 18,
    color: '#777',
    marginTop: 20,
  },

  colorContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },

  colorBox: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 15,
  },

  activeColor: {
    borderWidth: 3,
    borderColor: '#ddd',
  },

  sizeContainer: {
    flexDirection: 'row',
    marginTop: 20,
  },

  sizeBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f3f3',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  activeSize: {
    backgroundColor: '#555',
  },

  sizeText: {
    color: '#999',
    fontWeight: 'bold',
  },

  activeSizeText: {
    color: '#fff',
  },

  section: {
    marginTop: 30,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 20,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },

  description: {
    marginTop: 15,
    color: '#777',
    lineHeight: 24,
    fontSize: 15,
  },

  cartBtn: {
    height: 60,
    backgroundColor: '#333',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },

  cartText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});


const validateUser = () => {
  let error = {};
  let valid = true;

  if (!name.trim()) {
    error.name = "Name required";
    valid = false;
  }

  if (!email.trim()) {
    error.email = "Email required";
    valid = false;
  } else if (!email.includes("@")) {
    error.email = "Invalid email";
    valid = false;
  }

  if (password.length < 6) {
    error.password = "Password too short";
    valid = false;
  }

  setErrors(error);
  return valid;
};