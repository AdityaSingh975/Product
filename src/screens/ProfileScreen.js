import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { underline } from 'colors'

const ProfileScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
     <View style={styles.mainhead}>
      <Image source={require("../Assests/profileicon.png")} style={styles.profileicon}/>
      <View style={styles.profiletext}>
        <Text style={{fontSize:20, fontWeight:"bold", top:-4}}>Sunie Pham</Text>
        <Text>sunieux@gmail.com</Text>
      </View>
      <View>
       <TouchableOpacity onPress={()=>navigation.navigate('ProfileSetting')}>
         <Image source={require("../Assests/setting.png")}/>
       </TouchableOpacity>
      </View>
     </View>
     {/* list of item */}

     <View style={{
      height:400,
     top:120,
     backgroundColor:"#fff",
     elevation:10,
     marginLeft:20,
     marginRight:20,
     borderRadius:20,
     
     }}>
     <TouchableOpacity onPress={()=>navigation.navigate("Address")}>
       <View style={{flexDirection:"row",
        alignItems:"center", justifyContent:"space-between",
        marginLeft:20,
        marginRight:20,
        top:20,
       
      }}>
        
        <Image source={require("../Assests/location.png")}/>
        <Text style={{marginRight:160}}>Address</Text>
        <Image source={require("../Assests/rightsidearrow.png")}/>
   
      </View>
     </TouchableOpacity>
    <View style={styles.underline}/>
    <TouchableOpacity onPress={()=>navigation.navigate('Payment')}>
        <View style={{flexDirection:"row",
        alignItems:"center", justifyContent:"space-between",
        marginLeft:20,
        marginRight:20,
        top:20,
       
      }}>
        
        <Image source={require("../Assests/payment.png")}/>
        <Text style={{marginRight:145, left:10}}>Payment method</Text>
        <Image source={require("../Assests/rightsidearrow.png")}/>
   
      </View>
    </TouchableOpacity>
    <View style={styles.underline}/>
     <TouchableOpacity onPress={()=>navigation.navigate('Voucher')}>
       <View style={{flexDirection:"row",
        alignItems:"center", justifyContent:"space-between",
        marginLeft:20,
        marginRight:20,
        top:20,
       
      }}>
        
        <Image source={require("../Assests/redeem.png")}/>
        <Text style={{marginRight:160}}>Voucher</Text>
        <Image source={require("../Assests/rightsidearrow.png")}/>
   
      </View>
     </TouchableOpacity>
    <View style={styles.underline}/>
      <TouchableOpacity onPress={()=>navigation.navigate("MyWishList")}>
        <View style={{flexDirection:"row",
        alignItems:"center", justifyContent:"space-between",
        marginLeft:20,
        marginRight:20,
        top:20,
       
      }}>
        
        <Image source={require("../Assests/heartbg.png")}/>
        <Text style={{marginRight:160}}>My Wishlist</Text>
        <Image source={require("../Assests/rightsidearrow.png")}/>
   
      </View>
      </TouchableOpacity>
    <View style={styles.underline}/>
     <TouchableOpacity onPress={()=>navigation.navigate("Rating")}>
       <View style={{flexDirection:"row",
        alignItems:"center", justifyContent:"space-between",
        marginLeft:20,
        marginRight:20,
        top:20,
       
      }}>
        
        <Image source={require("../Assests/star.png")}/>
        <Text style={{marginRight:160}}>Rate this app</Text>
        <Image source={require("../Assests/rightsidearrow.png")}/>
   
      </View>
     </TouchableOpacity>
    <View style={styles.underline}/>
     <TouchableOpacity>
       <View style={{flexDirection:"row",
        alignItems:"center", justifyContent:"space-between",
        marginLeft:20,
        marginRight:20,
        top:20,
       
      }}>
        
        <Image source={require("../Assests/logout.png")}/>
        <Text style={{marginRight:160, left:-45}}>Log out</Text>
      </View>
     </TouchableOpacity>
     </View>  
        
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#fff",
  },
  mainhead:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    marginLeft:30,
    marginRight:30,
    top:60,
  },
  profileicon:{
   borderRadius:50
  },
  profiletext:{
  marginRight:60,
  },
  underline:{
   marginTop:40,
    height:2,
    width:"auto",
    backgroundColor:"#e4e1e1",
  
  },
})