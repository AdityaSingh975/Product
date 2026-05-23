import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

const CreateNewPassScreen = () => {
  const [password, setpassword]=useState('');
  const [ishidden, setishidden] = useState(true);
  const [confirm, setconfirm] = useState(true);
  return (
    <View style={styles.container}>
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
          <TextInput placeholder="New Password" style={styles.input}
          value={password}
          placeholderTextColor={"#635d5d"}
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
         placeholderTextColor={"#635d5d"} style={styles.input1} 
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
  );
};

export default CreateNewPassScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#fff"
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
    marginTop: 60,
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '500',
    marginRight: 40,
  },
  text: {
    marginLeft: 30,
    marginTop: 30,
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
  },
  input1: {
     width:300,
    borderBottomWidth: 1,
    borderColor: '#e2d6d6',
    marginLeft: 40,
    marginRight: 40,
    marginTop: 20,
    fontSize: 15,
    
  },
  inputsize: {
    marginTop: 70,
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
    marginTop:150,
  },btntext:{
    color:"#fff",
  },hidden:{
   marginLeft:-70,
  },hiddencontainer:{
    flexDirection:"row",
    marginTop:30
  },
});
