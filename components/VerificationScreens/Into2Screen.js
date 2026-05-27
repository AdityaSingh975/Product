import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Into2Screen = () => {
  const [curr, setcurr] = useState(false)
  const navigation = useNavigation()
  return (
    <View style={styles.main}>
      <View style={styles.container} />
      <View style={styles.bottomcontainer} />
      <View style={styles.textcontainer}>
        <Text style={styles.text}>Update trendy outfit</Text>
        <Text style={styles.midlltext}>
          Favorite brands and hottesrt trends
        </Text>
        <View style={styles.imagecontainer}>
          <Image source={require('../Assests/2.png')} />
        </View>
        <View style={styles.btncontainer}>
        
                    {false ? (
                      <View style={styles.circle1}></View>
                    ) : (
                      <View style={styles.circle}></View>
                    )}
                    { 
                     true ? (
                      <View style={styles.circle1}></View>
                    ) : <View style={styles.circle}></View>
                    }
                    {
                     false ? (<View style={styles.circle1}></View>
                      
                    ) :<View style={styles.circle}></View>
                     }
          </View>
          <TouchableOpacity style={styles.shopbtn} onPress={()=>navigation.navigate('Intro3')}>
            <Text style={styles.textbtn}>Shopping now</Text>
          </TouchableOpacity>
        </View>
    </View>
  );
};

export default Into2Screen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  bottomcontainer: {
    flex: 1,
    backgroundColor: '#2e2d2d',
  },
  textcontainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 60,
  },
  text: {
    textAlign: 'center',
    fontSize: 30,
    fontWeight: 'bold',
  },
  midlltext: {
    marginTop: 15,
    textAlign: 'center',
    fontSize: 20,
  },
  imagecontainer:{
    marginTop:20,
    marginRight:20,
  },
 btncontainer:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    marginTop:30,
 },

shopbtn:{
  height:40,
  width:200,
  backgroundColor:"#666363",
  borderRadius:30,
  justifyContent:"center",
  alignItems:"center",
  marginLeft:50,
  marginTop:20,
    borderWidth:1,
  borderColor:"#fff",
},
textbtn:{
  textAlign:"center",
  fontSize:20,
  fontWeight:"bold",
  color:"#fff",

},  circle: {
  borderRadius:30,
  height:10,
  width:10,
  borderWidth:1,
  borderColor:"#b6b6b6",
  margin:5,
  },
  circle1: {
    height: 10,
    width: 10,
    borderWidth: 1,
    borderColor: '#ffffff',
    margin: 5,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
});
