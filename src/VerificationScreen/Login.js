import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = ({navigation}) => {
  // const navigation = useNavigation();
  return (
    <View style={styles.maincontainer}>
      <Text style={styles.headingtext}>Log into{'\n'}
your account</Text>
      <View style={styles.input}>
        
        <TextInput
          placeholder="Email address"
          placeholderTextColor={'#504d4d'}
          style={styles.line}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={'#504d4d'}
          style={styles.line}
        />
       
      </View>
      <View style={styles.btn}>
        <TouchableOpacity onPress={()=>navigation.navigate('ForgotPassword')}>
          <Text style={styles.signupwith}>Forgot Password?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.signupbtn} onPress={()=>navigation.navigate('Bottomtab')}>
          <Text style={styles.signuptext}>Login</Text>
        </TouchableOpacity>
        <Text style={styles.signupwithlog}>or log in with</Text>
      </View>
      <View style={styles.imgcontainer}>
        <View style={styles.imgmain}>
          <Image source={require('../Assests/google.png')} style={styles.img} />
        </View>
        <View style={styles.imgmain}>
          <Image source={require('../Assests/apple.png')} style={styles.img} />
        </View>
        <View style={styles.imgmain}>
          <Image
            source={require('../Assests/facebook.png')}
            style={styles.img}
          />
        </View>
       
      </View>
       <View style={styles.bottom}>
          <Text style={styles.account}>Don’t have an account?
Sign Up</Text>
 <TouchableOpacity style={styles.loginbtn} onPress={()=>navigation.navigate('SignUp')}>
            <Text style={styles.login}>Log In</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    backgroundColor:"#FFFF",
    // marginTop:10
  },
  headingtext: {
    fontSize: 30,
    fontWeight: '500',
    marginLeft: 30,
    marginTop:80
  },
  input: {
    marginLeft: 20,
    marginTop: 40,
    marginRight: 20,
  },
  line: {
    borderBottomWidth: 1,
    borderColor: '#1d1d1d',
    margin: 20,
    color:"black"
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  signupbtn: {
    height: 55,
    width: 200,
    backgroundColor: '#2c2828',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:30,
    // borderWidth:2,
    // borderColor:"#fff",
  },signupwithlog:{
    marginTop:40,
    fontSize:15,
    color:"#888383"
  },
  signuptext: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '500',
    
  },
  signupwith: {
    marginTop: 24,
    color: '#979090',
    fontSize: 15,
    marginLeft:250,
  },
  img: {
    height: 40,
    width: 40,
    margin: 10,
  },
  imgcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  imgmain: {
    height: 50,
    width: 50,
    backgroundColor:"#FFF",
    borderWidth:2,
    borderRadius:30,
    borderColor:"#c9bbbb",
    alignItems:"center",
    justifyContent:"center",
   margin:10,
  },
  bottom:{
    alignItems:"center",
    justifyContent:"center",
    marginTop:60,
    flexDirection:"row",
  },
 loginbtn:{
  marginLeft:7,
 },
 login:{
  textDecorationLine:"underline",
 },
});
