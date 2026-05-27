import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';
import React from 'react';
const Collection1 = ({ navigation }) => {
  return (
<View style={{flex:1,}}>
        <ImageBackground
      source={require('../Assests/ads1.png')}
      style={{
        height: 250,
        width: 'auto',
      }}
      resizeMode="cover"
    >
      <TouchableOpacity onPress={() => navigation.navigate('Home')}>
        <Image
          source={require('../Assests/lefticoncover.png')}
          style={{
            marginTop: 35,
            marginLeft: 20,
            borderRadius: 30,
            borderColor: '#fff',
            elevation: 10,
            backgroundColor: '#fff',
            padding: 15,
          }}
        />
      </TouchableOpacity>
      <Text style={{left:230, top:-20, color:"#fff", fontSize:30,}}>Autumn {'\n'}Collection {'\n'}2021</Text>
    </ImageBackground> 
    {/* cards */}
            <View style={styles.cardcontainer}>
             <ScrollView>
                 <View style={{marginTop:20,marginBottom:30
              }}>
                  <View style={styles.cards}>
                    <View style={styles.boxcards}>
                        <Image source={require("../Assests/image78-2.png")} style={{resizeMode:"contain"}}/>
                    </View>
                    <View style={styles.boxcards}>
                         <Image source={require("../Assests/image78-1.png")} style={{resizeMode:"contain"}}/>
                         </View>
                </View>
                <View style={styles.cards2}>
                    <View style={styles.boxcards1}>
                         <Image source={require("../Assests/image94.png")} style={{resizeMode:"contain"}}/>
                    </View>
                    <View style={styles.boxcards1}>
                         <Image source={require("../Assests/image95.png")} style={{resizeMode:"contain"}}/>
                    </View>
                </View>
              </View>
              <TouchableOpacity style={styles.btn} onPress={()=>navigation.navigate("Collection2")}>
                <Text style={styles.btntext}>VIEW ALL</Text>
              </TouchableOpacity>
             </ScrollView>
            </View>
      </View>
  );
};

export default Collection1;

const styles = StyleSheet.create({
    cardcontainer:{
        flex:1,
        backgroundColor:"#fff",
        elevation:10,
        marginTop:-30,
        borderTopRightRadius:30,
        borderTopLeftRadius:30,
        
    },
  cards:{
  position:"absolute",
  left:200,
  },
  boxcards:{
    height:220,
    width:150,
    backgroundColor:"#c27676",
    margin:10,
    marginRight:20,
    marginLeft:-20,
    borderRadius:10,
    
  },
  boxcards1:{
    bottom:-30,
    height:220,
    width:150,
    backgroundColor:"#c27676",
    margin:10,
    // marginLeft:20,
    borderRadius:10,
    
  },
btn:{
    height:45,
    width:180,
    backgroundColor:"#000",
    left:220,
    alignItems:"center",
    justifyContent:"center",
    borderRadius:10,
 
 
},
btntext:{
    color:"#fff",
    right:20,
    fontSize:20,
    
},
});
