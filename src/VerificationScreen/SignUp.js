
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const SignUpScreen = () => {


  // state management
const [name, setname] = useState("");
const [emailaddress, setemailaddress] = useState("");
const [password, setpassword] = useState("");
const [confirmpass, setconfirmpass] = useState("");

// navigation.navigate('Bottomtab');
// validtion state
const [errorname, seterrorname] = useState("");

// handle textinput validation 
const ValidationTextInput = () =>{
if(!name || !name.trim()){
  seterrorname(true);
}

}

// submit button handle
const handleSubmit = ()=>{
if(ValidationTextInput()){
  navigation.navigate('Bottomtab');
}
}

  const navigation = useNavigation();
  return (
    <View style={styles.maincontainer}>
      <Text style={styles.headingtext}>Create{'\n'}your account</Text>
      <View style={styles.input}>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor={'#504d4d'}
          style={styles.line}
          value={name}
          onChangeText={({text})=>{setname(text)}}
        />
       
        {
          errorname ? ( <Text style={{color:'red', marginLeft:20, marginTop:-23}}>Name is require</Text> ) : null
        }
        <TextInput
          placeholder="Email address"
          placeholderTextColor={'#504d4d'}
          style={styles.line}
          onChangeText={({text})=>{setemailaddress(text)}}
          value={emailaddress}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor={'#504d4d'}
          style={styles.line}
          onChangeText={({text})=>{setpassword(text)}}
          value={password}
          secureTextEntry={true}
        />
        <TextInput
          placeholder="Confirm password"
          placeholderTextColor={'#504d4d'}
          style={styles.line}
          onChangeText={({text})=>{setconfirmpass(text)}}
          value={confirmpass}
          secureTextEntry={true}
        />
      </View>
      <View style={styles.btn}>
        <TouchableOpacity style={styles.signupbtn}
         onPress={()=>{
          ValidationTextInput();
         }
        
        }>
          <Text style={styles.signuptext}>SIGN UP</Text>
        </TouchableOpacity>
        <Text style={styles.signupwith}>or sign up with</Text>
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
          <Text style={styles.account}>Already have account?</Text>
           <TouchableOpacity style={styles.loginbtn} onPress={()=>navigation.navigate('Login')}>
            <Text style={styles.login}>Log In</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    backgroundColor:"#FFFF",
    // marginTop: 10,
  },
  headingtext: {
    fontSize: 30,
    fontWeight: '500',
    marginLeft: 30,
    marginTop:50
  },
  input: {
    marginLeft: 20,
    marginTop: 40,
    marginRight: 20,
  },
  line: {
    borderBottomWidth: 1,
    borderColor: '#b3aaaa',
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
    // borderWidth:2,
    // borderColor:"#fff",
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
    marginTop:30,
    flexDirection:"row",
  },
 loginbtn:{
  marginLeft:7,
 },
 login:{
  textDecorationLine:"underline",
 },
});
