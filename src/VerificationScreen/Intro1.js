import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Into1Screen = ({navigation}) => {
  const [curr, setcurr] = useState(false);
    // const navigation =useNavigation();
  return (
    <View style={styles.main}>
      <View style={styles.container} />
      <View style={styles.secondcontainer} />
      <View style={styles.header}>
        <Text style={styles.toptext}>Discover something new</Text>
        <Text style={styles.midtext}>Special new arrivals just for you</Text>
        <View style={styles.imagecontainer}>
          <Image source={require('../Assests/1.png')} />
        </View>
        <View style={styles.btnradius}>
          {/* set radius full functional */}
          {true ? (
            <View style={styles.circle1}></View>
          ) : (
            <View style={styles.circle}></View>
          )}
          { 
           false ? (
            <View style={styles.circle1}></View>
          ) : <View style={styles.circle}></View>
          }
          {
           false ? (<View style={styles.circle1}></View>
            
          ) :<View style={styles.circle}></View>
           }
        </View>
        <TouchableOpacity style={styles.buybtn} onPress={()=>navigation.navigate('Intro2')}>
          <Text style={styles.buytext}>Shopping now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Into1Screen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  secondcontainer: {
    flex: 1,
    backgroundColor: '#2c2a2a',
  },
  header: {
    position: 'absolute',
    alignSelf: 'center',
    top: 50,
  },
  toptext: {
    fontSize: 30,
    width: 360,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  midtext: {
    textAlign: 'center',
    marginTop: 10,
  },
  imagecontainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  btnradius: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  circle: {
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
  buybtn: {
    backgroundColor: '#575454',
    height: 40,
    width: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 85,
    marginTop: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#fcfcfc',
  },
  buytext: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
