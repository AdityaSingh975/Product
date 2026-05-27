import { StyleSheet, Text, View,Image,TextInput } from 'react-native'
import React from 'react'

const VerificationScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        <Image source={require("../Assests/lefticoncover.png")} style={styles.lefticon}/>
      </View>
      <Text style={styles.forgottext}>Verification code</Text>
      <Text style={styles.text}>Please enter the verification code we sent {'\n'}to your email address</Text>
      <View style={styles.inputicon}>
      <TextInput style={styles.input}/>
      <TextInput style={styles.input}/>
      <TextInput style={styles.input}/>
      <TextInput style={styles.input}/>
       </View>
       <Text style={styles.resend}>Resend in 00:10</Text>
    </View> 
  )
}

export default VerificationScreen

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#fff"
  },
  icon:{
    height:40,
    width:40,
    marginTop:20,
    alignItems:"center",
    justifyContent:"center",
  },
  lefticon:{
    height:40,
    width:40,
    backgroundColor:"#fff",
    elevation:3,
    borderRadius:20,
    textAlign:"center",
    marginLeft:30,
  },
  forgottext:{
    marginTop:60,
    marginLeft:30,
    fontSize:20,
    fontWeight:"500",
  },
  text:{
    marginLeft:30,
    marginTop:30,
    lineHeight:25,
    color:"#685656"
  },
  inputicon:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    marginTop:50,
  },
  input:{
    borderWidth:1,
    borderColor:"#bebbbb",
    height:58,
    width:58,
    borderRadius:30,
    margin:10,
  },
resend:{
  marginTop:40,
  marginLeft:20,
  color:"#9e9b9b"
},
})