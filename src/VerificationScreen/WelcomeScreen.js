import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React,{useNavigation} from 'react'
const WelcomeScreen = ({navigation}) => {
 
  return (
    <ImageBackground
    style={styles.bgImage}
    source={require('../Assests/bg.png')}
    >
      <View style={styles.container}> 
        <Text style={styles.welcome}>Welcome to Fluxstore!</Text>
        <Text style={styles.wlctext}>The Home for a fashionista</Text>
        <View style={styles.btncontainer}>
          <TouchableOpacity style={styles.btn} onPress={()=>navigation.navigate('Intro1')}> 
            <Text style={styles.btntext}>Get Started</Text>
          </TouchableOpacity >
        </View>
      </View>
    </ImageBackground>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  bgImage:{
    flex:1,
    opacity:4,
  },
  container:{
    marginTop:450,
    alignItems:"center",
    justifyContent:"center",
  
  },
  welcome:{
    fontSize:30,
    color:"#fdfdfd",
    fontWeight:"bold",
  },
  wlctext:{
    marginTop:10,
    fontSize:21,
    fontWeight:"bold",
    color:"#fafafa"
  },
  btn:{
    width:200,
    height:50,
    alignItems:"center",
    justifyContent:"center",
    margin:20,
    backgroundColor:"#5f5757",
    borderRadius:30,
    borderWidth:2,
    borderColor:"#FFF",
  },
  btntext:{
    fontSize:17,
    fontWeight:"bold",
    color:"#FFF",
  }
})