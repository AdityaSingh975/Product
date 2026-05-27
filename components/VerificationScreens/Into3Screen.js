import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Into3Screen = () => {
  const [curr, setcurr] = useState(false);
  const navigation = useNavigation();
  return (
    <View style={styles.main}>
      <View style={styles.container} />
      <View style={styles.midcontainer} />
      <View style={styles.header}>
        <Text style={styles.headertext}> Explore your true style </Text>
        <Text style={styles.midtext}>
          Relax and let us bring the style to you{' '}
        </Text>
        <View style={styles.imagecontainer}>
          <Image source={require('../Assests/3.png')} style={styles.img} />
        </View>
        <View style={styles.btncontainer}>
       
          {false ? (
            <View style={styles.circle1}></View>
          ) : (
            <View style={styles.circle}></View>
          )}
          {false ? (
            <View style={styles.circle1}></View>
          ) : (
            <View style={styles.circle}></View>
          )}
          {true ? (
            <View style={styles.circle1}></View>
          ) : (
            <View style={styles.circle}></View>
          )}
        </View>
        <TouchableOpacity
          style={styles.shopbtn}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Text style={styles.shoptext}>Shopping now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Into3Screen;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  midcontainer: {
    flex: 1,
    backgroundColor: '#242323',
  },
  header: {
    position: 'absolute',
    alignSelf: 'center',
    top: 40,
  },
  headertext: {
    fontSize: 30,
    fontWeight: 'bold',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  midtext: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 20,
    fontWeight: '500',
  },
  imagecontainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  img: {
    borderRadius: 30,
  },
  // circleheader:{
  //   flexDirection:"row",
  //   alignSelf:"center",
  //   marginTop:20,
  // },
  shopbtn: {
    height: 40,
    width: 200,
    backgroundColor: '#777474',
    alignSelf: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ffffff',
    marginTop: 30,
  },
  shoptext: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  btncontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  circle: {
    borderRadius: 30,
    height: 10,
    width: 10,
    borderWidth: 1,
    borderColor: '#b6b6b6',
    margin: 5,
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
