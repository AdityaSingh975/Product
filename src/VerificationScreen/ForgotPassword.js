import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const ForgotPassScreen = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.container}>
      <View style={styles.icon}>
         <TouchableOpacity onPress={()=>navigation.navigate('Login')}>
        <Image source={require("../Assests/lefticoncover.png")} style={styles.lefticon}/> 
         </TouchableOpacity>
      </View>
      <Text style={styles.forgottext}>Forgot password?</Text>
      <Text style={styles.text}>Enter email associated with your account{'\n'}and we’ll send and email with intructions{'\n'} to reset your password</Text>
      <View style={styles.inputicon}>
       
          <Image source={require("../Assests/emailicon.png")} style={styles.emailicon}/>
      
        <TextInput placeholder='enter your email here'
        placeholderTextColor={"#635d5d"}
        style={styles.inputtext}
        />
      </View>
    </View>
  )
}

export default ForgotPassScreen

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
    lineHeight:20,
    color:"#685656"
  },
  inputicon:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#fff",
    elevation:2,
    marginRight:30,
    marginLeft:30,
    marginTop:50,
    borderRadius:20,
  },
  emailicon:{
    marginLeft:15
  },
  inputtext:{
    marginLeft:10,
  },
})