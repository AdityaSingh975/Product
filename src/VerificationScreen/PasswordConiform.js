import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, Button } from 'react-native';
import React, { useState } from 'react';

const PasswordConfirmScreen = () => {
  const [password, setpassword]=useState('');
  const [ishidden, setishidden] = useState(true);
  const [confirm, setconfirm] = useState(true);
  return (
    <View style={styles.container}>
  <View style={styles.container1}>
      <View style={styles.icon}>
        <Image
          source={require('../Assests/lefticoncover.png')}
          style={styles.lefticon}
        />
      </View>
      <Text style={styles.forgottext}>Create new password</Text>
      <Text style={styles.text}>
        Your new password must be different{'\n'}from previously used password      {'\n'}             
      </Text>
      <View style={styles.inputsize}>
        <View style={styles.hiddencontainer}>
          <TextInput placeholder="New Password"
          placeholderTextColor={'#535050'}
          style={styles.input}
          value={password}
          onChangeText={(text)=>setpassword(text)}
          secureTextEntry={ishidden}
          /> 
          <TouchableOpacity onPress={()=>setishidden(!ishidden)}>
       {
        ishidden ? <Image source={require('../Assests/visibleoff.png')} style={{position:"absolute", marginLeft:350, right:50, top:10,}}/>:<Image source={require('../Assests/visibleEye.png')} style={{position:"absolute", marginLeft:350, right:50, top:10,}}/>
        
       }
       </TouchableOpacity>
         
        </View>
        
       <View  style={styles.hiddencontainer}>
         <TextInput placeholder="Confirm Password"
         placeholderTextColor={'#464242'}
         style={styles.input1} 
         secureTextEntry={confirm}
         />
           <TouchableOpacity onPress={()=>setconfirm(!confirm)}>
       {
        confirm ? <Image source={require('../Assests/visibleoff.png')} style={{position:"absolute", marginLeft:350, right:50, top:10,}}/>:<Image source={require('../Assests/visibleEye.png')} style={{position:"absolute", marginLeft:350, right:50, top:10,}}/>
        
       }
       </TouchableOpacity>
       </View>
      </View>
    <View style={styles.btncontainer}>
          <TouchableOpacity style={styles.btn}>
        <Text style={styles.btntext}>Confirm</Text>
      </TouchableOpacity>
    </View>
    </View>
    <View style={{flex:1, alignItems:"center",marginTop:180}}>
       <Text style={styles.top}></Text>
       <View style={styles.footer}>
        <View style={styles.success}>
          <Image source={require('../Assests/Success.png')}/>
        </View>
         <Text style={styles.footertext}>Your password has been changed</Text>
          <Text style={styles.footertext1}>Welcome back! Discover now!</Text>
          <TouchableOpacity style={styles.footerbtn}>
            <Text style={styles.btntext}>Browse home</Text>
          </TouchableOpacity>
    </View>
      </View>   
          
    </View>
  
  );
};

export default PasswordConfirmScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#c9c4c4"
  },
  container1: {
    flex: 1,
    backgroundColor:"#c9c4c4"
  },
  icon: {
    height: 40,
    width: 40,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lefticon: {
    height: 40,
    width: 40,
    backgroundColor: '#fff',
    elevation: 3,
    borderRadius: 20,
    textAlign: 'center',
    marginLeft: 30,
  },
  forgottext: {
    marginTop: 30,
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '500',
    marginRight: 40,
  },
  text: {
    marginLeft: 30,
    marginTop: 10,
    lineHeight: 25,
    color: '#685656',
    alignItems: 'center',
    textAlign: 'center',
    marginRight: 110,
  },
  input: {
    width:300,
    borderBottomWidth: 1,
    borderColor: '#e2d6d6',
    marginLeft: 40,
    marginRight: 40,
    fontSize: 15,
    marginTop:10,
    color:"black"
  },
  input1: {
     color:"black",
     width:300,
    borderBottomWidth: 1,
    borderColor: '#e2d6d6',
    marginLeft: 40,
    marginRight: 40,
    marginTop: 10,
    fontSize: 15,
    
  },
  inputsize: {
    marginTop: 10,
  },btn:{
    backgroundColor:"#0f0e0e",
    height:40,
    width:150,
    borderRadius:30,
    alignItems:"center",
    justifyContent:"center",
  },btncontainer:{
    alignItems:"center",
    justifyContent:"center",
    marginTop:170,
  },btntext:{
    color:"#fff",
  },hidden:{
   marginLeft:-70,
  },hiddencontainer:{
    flexDirection:"row",
    marginTop:10
  },
  footer:{
    height:"100%",
    width:"100%",
    backgroundColor:"white",
    marginTop:10,
    borderTopRightRadius:30,
    borderTopLeftRadius:30,
    alignItems:"center",
    
  },
  top:{
    backgroundColor:"#ffffff",
  height:5,
  width:100,
  borderRadius:20,
  },success:{
    backgroundColor:"#f0e9e9",
    height:100,
    width:100,
    borderRadius:50,
    alignItems:"center",
    justifyContent:"center",
    marginTop:3,
  },footertext:{
    fontSize:20,
    fontWeight:"bold",
    marginTop:30,
  },
  footertext1:{
    marginTop:10,
    fontSize:15,
    fontWeight:400,
    color:"#7e7c7c"
  },
  footerbtn:{
    marginTop:20,
    backgroundColor:"black",
    height:50,
    width:200,
    alignItems:"center",
    justifyContent:"center",
    borderRadius:30,
  },btntext:{
    color:"#fff",
    fontSize:15,
    fontWeight:400
  },
});
