import { StyleSheet, Text, View,TouchableOpacity,Image } from 'react-native'
import React from 'react'

const Voucher = ({navigation}) => {
  return (
    <View style={styles.container}>
     <View style={styles.headercontainer}>
              <TouchableOpacity
                onPress={() => navigation.navigate('ProfileScreen')}
              >
                <Image
                  source={require('../../Assests/lefticoncover.png')}
                  style={styles.imageleftnav}
                />
              </TouchableOpacity>
              <Text style={styles.headertext}>Voucher</Text>
            </View>


            
            {/* voucher */}
           
             <View style={styles.cardcontainer}>
              <View style={styles.cardbox1}> 
                <View style={styles.cardbox5}>
                  <View style={styles.dot}/></View>
                <View style={styles.cardbox6}></View>
              <View style={styles.boxcontainerhead}>
                  <View style={styles.box1}>
                  <Text style={{color:"#fff",fontSize:30, fontWeight:"bold"}}>50%</Text>
                </View>
                <View style={styles.textbox}>
                  <Text style={{fontSize:20, fontWeight:"bold", top:-5}}>Black Friday</Text>
                  <Text>Sale off 50%</Text>
                  <Text style={{fontSize:15, marginTop:5, fontWeight:"bold"}}>Code: fridaysale</Text>
                </View>
                <View style={styles.textbox1}>
                  <Text style={{top:-5}}>Exp.</Text>
                  <Text style={{fontSize:13, marginTop:5, fontWeight:"bold"}}>20</Text>
                  <Text style={{fontSize:15, marginTop:5, fontWeight:"bold"}}>Dec</Text>
                </View>
              </View>
                <View style={{marginTop:-88, marginLeft:-20}}> 
              <View style={styles.cardbox3}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox4}></View>
            </View>
                </View>
           </View>
           
             <View style={styles.cardcontainer}>
              <View style={styles.cardbox1}> 
                <View style={styles.cardbox5}>
                  <View style={styles.dot}/></View>
                <View style={styles.cardbox6}></View>
              <View style={styles.boxcontainerhead}>
                  <View style={styles.box2}>
                  <Text style={{color:"#fff",fontSize:30, fontWeight:"bold"}}>30%</Text>
                </View>
                <View style={styles.textbox}>
                  <Text style={{fontSize:20, fontWeight:"bold", top:-5}}>Holiday Sale</Text>
                  <Text>Sale off 30%</Text>
                  <Text style={{fontSize:15, marginTop:5, fontWeight:"bold"}}>Code: holiday30</Text>
                </View>
                <View style={styles.textbox1}>
                  <Text style={{top:-5}}>Exp.</Text>
                  <Text style={{fontSize:13, marginTop:5, fontWeight:"bold"}}>22</Text>
                  <Text style={{fontSize:15, marginTop:5, fontWeight:"bold"}}>Dec</Text>
                </View>
              </View>
                <View style={{marginTop:-88, marginLeft:-20}}> 
              <View style={styles.cardbox3}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox4}></View>
            </View>
                </View>
           </View>
           
             <View style={styles.cardcontainer}>
              <View style={styles.cardbox1}> 
                <View style={styles.cardbox5}>
                  <View style={styles.dot}/></View>
                <View style={styles.cardbox6}></View>
              <View style={styles.boxcontainerhead}>
                  <View style={styles.box3}>
                  <Text style={{color:"#fff",fontSize:30, fontWeight:"bold"}}>20%</Text>
                </View>
                <View style={styles.textbox}>
                  <Text style={{fontSize:20, fontWeight:"bold", top:-5}}>First order</Text>
                  <Text style={{fontSize:10}}>20% off your first order</Text>
                  <Text style={{fontSize:15, marginTop:5, fontWeight:"bold"}}>Code: welcome   </Text>
                </View>
                <View style={styles.textbox1}>
                  <Text style={{top:-5}}>Exp.</Text>
                  <Text style={{fontSize:13, marginTop:5, fontWeight:"bold"}}>30</Text>
                  <Text style={{fontSize:15, marginTop:5, fontWeight:"bold"}}>Dec</Text>
                </View>
              </View>
                <View style={{marginTop:-88, marginLeft:-20}}> 
              <View style={styles.cardbox3}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox2}></View>
              <View style={styles.cardbox4}></View>
            </View>
                </View>
           </View>
    </View>
  )
}

export default Voucher

const styles = StyleSheet.create({
   container: {
    flex: 1,
  
  },
  headercontainer: {
    flexDirection: 'row',
    marginTop: 30,
    alignItems: 'center',
    marginLeft: 20,
  },
  imageleftnav: {
    marginRight: 85,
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
  cardcontainer:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:20,
    top:80
  },
  cardbox1:{
    height:88,
    width:315,
    backgroundColor:"#ffffff",
    borderTopRightRadius:20,
    borderBottomEndRadius:20,
    elevation:10,
    marginTop:20
  },
  cardbox2:{
    marginLeft:20,
    top:-12,
    height:10,
    width:8,
    margin:2,
    backgroundColor:"#e9e9e9",
    borderTopRightRadius:20,
    borderBottomRightRadius:20,
  },
  cardbox3:{
    marginLeft:20,
    top:-12,
    height:10,
    width:8,
    margin:2,
    backgroundColor:"#e9e9e9",
    borderBottomRightRadius:20,
  },
  cardbox4:{
    marginLeft:20,
    top:-15,
  height:10,
    width:8,
    margin:2,
    backgroundColor:"#e9e9e9",
    borderTopRightRadius:20,
  },
  cardbox5:{
    marginLeft:220,
    top:-5,
    height:10,
    width:20,
    margin:2,
    backgroundColor:"#e9e9e9",
   borderBottomRightRadius:20,
   borderBottomLeftRadius:20,
    alignItems:"center",
    
  },
  cardbox6:{
    marginLeft:220,
    top:63,
    height:10,
    width:20,
    margin:2,
    backgroundColor:"#e9e9e9",
    borderTopRightRadius:20,
    borderTopLeftRadius:20,
   
  },
dot:{
  marginTop:10,
  height:80,
  borderWidth:1,
  borderStyle:"dashed",
  borderColor:"#fff",
  backgroundColor:"#aaa9a9",
},
box1:{
  height:68,
  width:69,
  backgroundColor:"#000",
  marginLeft:15,
  top:-20,
  borderRadius:10,
  alignItems:"center",
  justifyContent:"center",
},
box2:{
  height:68,
  width:69,
  backgroundColor:"#7e7e7e",
  marginLeft:15,
  top:-20,
  borderRadius:10,
  alignItems:"center",
  justifyContent:"center",
},
box3:{
  height:68,
  width:69,
  backgroundColor:"#bdbdbd",
  marginLeft:15,
  top:-20,
  borderRadius:10,
  alignItems:"center",
  justifyContent:"center",
},
boxcontainerhead:{
  flexDirection:"row",
  alignItems:"center",
  justifyContent:"space-between",
 
},
textbox:{
  marginTop:-40,
  marginRight:80,
  marginLeft:20
},
textbox1:{
  marginTop:-40,
  marginRight:70,
  marginLeft:-10
},
})