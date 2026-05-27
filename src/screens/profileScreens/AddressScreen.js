import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';

const AddressScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headercontainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('CheckOutAddress')}
        >
          <Image
            source={require('../../Assests/lefticoncover.png')}
            style={styles.imageleftnav}
          />
        </TouchableOpacity>
        <Text style={styles.headertext}>Delivery address</Text>
      </View>

      {/* box */}
      <View style={styles.boxhead}>
        <View style={styles.boxcontainer}>
       <View style={styles.circlehead}>
         <View style={styles.circle}></View>
        <View style={styles.circle1}></View>
       </View>
       <View style={{marginLeft:-90,   marginTop:-30}}>
        <Image source={require("../../Assests/hero.png")}/>
       </View>
       <View style={{marginLeft:-70,  marginTop:-30}}>
        <Text style={{fontSize:16, marginTop:5, color:"#969696"}}>SEND TO</Text>
        <Text style={{marginTop:5, fontSize:20, fontWeight:"bold"}}>My Office</Text>
       </View>
       <View style={{marginTop:-50}}>
        <TouchableOpacity onPress={()=>navigation.navigate('CheckOutAddress')}>
          <Text style={{marginRight:30, color:"red", textDecorationLine:"underline"}}>Edit</Text>
        </TouchableOpacity>
       </View>
          {/* </View> */}
       
      </View>
      <Text style={{marginTop:-30, color:"#858585"}}>SBI Building, street 3, Software Park</Text>
      </View>
      {/* box */}
      <View style={styles.boxhead}>
        <View style={styles.boxcontainer}>
       <View style={styles.circlehead}>
         <View style={styles.circle}></View>
        {/* <View style={styles.circle1}></View> */}
       </View>
       <View style={{marginLeft:-90,   marginTop:-30}}>
        <Image source={require("../../Assests/house1.png")}/>
       </View>
       <View style={{marginLeft:-70,  marginTop:-30}}>
        <Text style={{fontSize:16, marginTop:5, color:"#969696"}}>SEND TO</Text>
        <Text style={{marginTop:5, fontSize:20, fontWeight:"bold"}}>My Office</Text>
       </View>
       <View style={{marginTop:-50}}>
        <TouchableOpacity onPress={()=>navigation.navigate('CheckOutAddress')}>
          <Text style={{marginRight:30, color:"red", textDecorationLine:"underline"}}>Edit</Text>
        </TouchableOpacity>
       </View>
          {/* </View> */}
       
      </View>
      <Text style={{marginTop:-30, color:"#858585"}}>SBI Building, street 3, Software Park</Text>
      </View>
   <View style={{alignItems:"center", justifyContent:"center"}}>
       <TouchableOpacity style={{height:50, borderRadius:30, width:200, backgroundColor:"#000", marginTop:250, alignItems:"center", justifyContent:"center",}}>
        <Text style={{color:"#fff", fontSize:20, fontWeight:"bold"}}>Add New Address</Text>
      </TouchableOpacity>
   </View>
    </View>
  );
};

export default AddressScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headercontainer: {
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center',
    marginLeft: 20,
  },
  imageleftnav: {
    marginRight: 60,
    height: 25,
    width: 25,
    backgroundColor: '#fff',
    elevation: 10,
    borderRadius: 50,
  },
  headertext: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  boxhead:{
    alignItems:"center",
    justifyContent:"center",
    marginTop:40,

  },
  // boxdir:{
  //   flexDirection:"row"
  // },
  boxcontainer:{
    height:110,
    width:300,
    backgroundColor:"#fff",
    elevation:10,
   borderRadius:20,
   flexDirection:"row",
   alignItems:"center",
   justifyContent:"space-between",
   
  },
circlehead:{
  alignItems:"center",
  justifyContent:"center",
  marginLeft:20,
  marginRight:20,
  marginTop:-30
},
  circle:{
    height:20,
    width:20,
    backgroundColor:"#fff",
    borderRadius:50,
    borderWidth:1,
    borderColor:"#b1b1b1",
  },
  circle1:{
    height:10,
    width:10,
    backgroundColor:"#000",
    borderRadius:50,
    position:"absolute",
  },
});
