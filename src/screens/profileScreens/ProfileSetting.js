import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import React from 'react';

const SettingScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.profileimg}>
        <Image
          source={require('../../Assests/profileicon.png')}
          style={{ borderRadius: 40, height: 80, width: 80 }}
        />
      </View>
      <View style={styles.imgbg}>
        <Image source={require('../../Assests/camera.png')} />
      </View>
      <View style={styles.inputcontainer}>
        <View style={styles.inputcontainer1}>
          <Text style={styles.profiletext}>First Name</Text>
          <TextInput
            placeholder="Anil"
            placeholderTextColor={'#6d6d6d'}
            style={styles.input}
          />
        </View>
        <View style={styles.inputcontainer2}>
          <Text style={styles.profiletext}>Last Name</Text>
          <TextInput
            placeholder="Singh"
            placeholderTextColor={'#6d6d6d'}
            style={styles.input}
          />
        </View>
      </View>
      <View style={styles.emailcontainer}>
        <Text style={styles.profiletext}>Email</Text>
        <TextInput
          placeholder="Kiplxyz@gmail.com"
          placeholderTextColor={'#6d6d6d'}
          style={styles.input}
        />
      </View>
      <View style={styles.inputcontainer3}>
        <View style={styles.inputcontainer4}>
          <Text style={styles.profiletext}>Gender</Text>
          <TextInput
            placeholder="Male"
            placeholderTextColor={'#6d6d6d'}
            style={styles.input}
          />
        </View>
        <View style={styles.inputcontainer5}>
          <Text style={styles.profiletext}>Phone</Text>
          <TextInput
            placeholder="(+1)23456789"
            placeholderTextColor={'#6d6d6d'}
            style={styles.input}
          />
        </View>
      </View>
     <View style={styles.btncontainer}>
     
       <TouchableOpacity style={styles.btn} onPress={()=>navigation.navigate('ProfileScreen')}>
       <Text style={styles.buttontext}>Save change</Text>
      </TouchableOpacity>
     </View>
    </View>
  );
};

export default SettingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor:"black"
  },
  imgbg: {
    height: 40,
    width: 40,
    backgroundColor: '#525252',
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 180,
    marginTop: -25,
  },
  profileimg: {
    alignItems: 'center',
    marginTop: 80,
  },
  inputcontainer: {
    marginTop: 80,
    marginLeft: 20,
    marginRight: 20,
    flexDirection: 'row',
  },
  inputcontainer1: {
    borderBottomWidth: 1,
    marginLeft: 10,
    marginRight: 10,
    width: 170,
  },
  inputcontainer2: {
    borderBottomWidth: 1,
    marginLeft: 10,
    marginRight: 10,
    width: 110,
  },
  profiletext: {
    fontSize: 20,
    color: '#807d7d',
    marginLeft: 3,
  },
  input: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  emailcontainer: {
    marginLeft: 30,
    borderBottomWidth: 1,
    marginRight: 30,
    marginTop: 30,
  },
  inputcontainer3: {
    marginTop: 30,
    marginLeft: 20,
    marginRight: 20,
    flexDirection: 'row',
  }, 
  inputcontainer4: {
    borderBottomWidth: 1,
    marginLeft: 10,
    marginRight: 10,
    width: 110,
  },
   inputcontainer5: {
    borderBottomWidth: 1,
    marginLeft: 10,
    marginRight: 10,
    width: 170,
  },
  btn:{
    // padding:20,
    height:50,
    width:200,
    backgroundColor:"#333030",
   borderRadius:30,
   alignItems:"center",
   justifyContent:"center",
  },
  btncontainer:{
    alignItems:"center",
    justifyContent:"center",
    marginTop:90,
  },
  buttontext:{
    color:"#ffffff",
    fontSize:20,
    fontWeight:"bold",
  }
});
