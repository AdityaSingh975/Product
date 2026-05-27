import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import { Rating } from 'react-native-ratings';
const Collection2 = ({ navigation }) => {
  const [rating, setRating] = useState(3);
  const [save, setsave] = useState(false);
   const toggleHeart = id => {

    if (likedItems.includes(id)) {
      setLikedItems(likedItems.filter(itemId => itemId !== id));
    } else {
      setLikedItems([...likedItems, id]);
    }

  };

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={require('../Assests/ads1.png')}
        style={{
          height: 250,
          width: 'auto',
        }}
        resizeMode="cover"
      >
        <TouchableOpacity onPress={() => navigation.navigate('Collection1')}>
          <Image
            source={require('../Assests/lefticoncover.png')}
            style={{
              marginTop: 35,
              marginLeft: 20,
              borderRadius: 30,
              borderColor: '#fff',
              elevation: 10,
              backgroundColor: '#fff',
              padding: 15,
            }}
          />
        </TouchableOpacity>
        <Text style={{ left: 230, top: -20, color: '#fff', fontSize: 30 }}>
          Autumn {'\n'}Collection {'\n'}2021
        </Text>
      </ImageBackground>
      {/* box */}
      <View style={styles.cardcontainer}>
        <ScrollView horizontal={false}>
          <View style={styles.boxcontainer}>
            <View style={styles.boxheder}>
             
                <Image
                source={require('../Assests/image78-1.png')}
                style={styles.boximg}
              />
              <TouchableOpacity style={{position:"absolute", top:30, left:125, height:30,width:30,backgroundColor:"#fff", alignItems:"center",justifyContent:"center", borderRadius:40,
                elevation:10,
               }}  onPress={()=>setsave(!save)}>
              {
                save?  <Image source={require("../Assests/h.png")}/>:<Image source={require("../Assests/heartbg.png")}/>
              }

              </TouchableOpacity>
              <Text style={styles.title}>Lihua Tunic White</Text>
              <Text style={styles.price}>$ 53.00</Text>
               <View style={{right:145, top:5}}>
               <Rating
                type="star"
                ratingCount={5}
                imageSize={10}
                startingValue={rating}
                onFinishRating={value => setRating(value)}
            
              />
             </View>
            </View>

            <View style={styles.boxheder1}>
              <Image
                source={require('../Assests/MaskGroup20.png')}
                style={styles.boximg}
              />
              <TouchableOpacity style={{position:"absolute", top:30, left:125, height:30,width:30,backgroundColor:"#fff", alignItems:"center",justifyContent:"center", borderRadius:40,
                elevation:10,
               }}  onPress={()=>setsave(!save)}>
              {
                save?  <Image source={require("../Assests/h.png")}/>:<Image source={require("../Assests/heartbg.png")}/>
              }

              </TouchableOpacity>
              <Text style={styles.title}>Lihua Tunic White</Text>
              <Text style={styles.price}>$ 53.00</Text>
                <View style={{right:50, top:5}}>
               <Rating
                type="star"
                ratingCount={5}
                imageSize={10}
                startingValue={rating}
                onFinishRating={value => setRating(value)}
              />
             </View>
            </View>
          </View>
          <View style={styles.boxcontainer}>
            <View style={styles.boxheder}>
              <Image
                source={require('../Assests/image94.png')}
                style={styles.boximg}
              />
              <TouchableOpacity style={{position:"absolute", top:30, left:125, height:30,width:30,backgroundColor:"#fff", alignItems:"center",justifyContent:"center", borderRadius:40,
                elevation:10,
               }}  onPress={()=>setsave(!save)}>
              {
                save?  <Image source={require("../Assests/h.png")}/>:<Image source={require("../Assests/heartbg.png")}/>
              }

              </TouchableOpacity>
              <Text style={styles.title}>Lihua Tunic White</Text>
              <Text style={styles.price}>$ 53.00</Text>
              <View style={{right:145, top:5}}>
                <Rating
                type="star"
                ratingCount={5}
                imageSize={10}
                startingValue={rating}
                onFinishRating={value => setRating(value)}
              />
              </View>
            </View>

            <View style={styles.boxheder1}>
              <Image
                source={require('../Assests/image78-2.png')}
                style={styles.boximg}
              />
                <TouchableOpacity style={{position:"absolute", top:30, left:125, height:30,width:30,backgroundColor:"#fff", alignItems:"center",justifyContent:"center", borderRadius:40,
                elevation:10,
               }}  onPress={()=>setsave(!save)}>
              {
                save?  <Image source={require("../Assests/h.png")}/>:<Image source={require("../Assests/heartbg.png")}/>
              }

              </TouchableOpacity>
              <Text style={styles.title}>Lihua Tunic White</Text>
              <Text style={styles.price}>$ 53.00</Text>
             <View style={{right:50, top:5}}>
               <Rating
                type="star"
                ratingCount={5}
                imageSize={10}
                startingValue={rating}
                onFinishRating={value => setRating(value)}
            
              />
             </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default Collection2;

const styles = StyleSheet.create({
  cardcontainer: {
    flex: 1,
    backgroundColor: '#fff',
    elevation: 10,
    marginTop: -30,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },

  boxcontainer: {
    marginTop:-10,
    marginBottom: 30,
  },
  boxheder: {
    marginLeft: 10,
    marginRight: -10,
    
  },
  boxheder1: {
    position: 'absolute',
    marginLeft: 180,
  },
  boximg: {
    height: 236,
    width: 150,
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    borderRadius: 10,
    
  },
  title: {
    marginLeft: 13,
    marginTop: 5,
    color: '#727171',
    fontWeight: 'bold',
  },
  price: {
    marginLeft: 13,
    marginTop: 5,
    color: 'black',
    fontWeight: 'bold',
  },
});
