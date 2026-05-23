import { StyleSheet, Text, View,ScrollView,TouchableOpacity } from 'react-native'
import React from 'react'

const DeliveredScreen = () => {
  return (
    <View style={styles.container}>
         <ScrollView>
        <View style={styles.headercontainer}>
        <View style={styles.boxcontainer}>
         <Text style={styles.boxtext}>Order #1524</Text>
         <Text style={styles.datetext}>13/05/2021</Text>
       </View>
       <View style={styles.textcontainer}>
         <Text style={styles.tracktext}>Tracking number: </Text>
         <Text>IK287368838</Text>
       </View>
       <View style={styles.quantitycontainer}>
         <Text style={{color:"#7e7e7e"}}>Quanlity: <Text style={{color:"black"}}>2</Text></Text>
         <Text style={{color:"#7e7e7e"}}>Subtotal: <Text style={{color:"black"}}>$110</Text> </Text>
       </View>
       <View style={styles.pendingbox}>
         <TouchableOpacity>
           <Text style={{color:"green"}}>DELIVERED</Text>
         </TouchableOpacity>
         <TouchableOpacity  style={styles.detailsbtn}>
           <Text style={{color:"black", fontWeight:"bold"}}>Details</Text>
         </TouchableOpacity>
       </View>
   
     </View>
      <View style={styles.headercontainer}>
        <View style={styles.boxcontainer}>
         <Text style={styles.boxtext}>Order #1524</Text>
         <Text style={styles.datetext}>16/05/2021</Text>
       </View>
       <View style={styles.textcontainer}>
         <Text style={styles.tracktext}>Tracking number: </Text>
         <Text>IK287368840</Text>
       </View>
       <View style={styles.quantitycontainer}>
         <Text style={{color:"#7e7e7e"}}>Quanlity: <Text style={{color:"black"}}>3</Text></Text>
         <Text style={{color:"#7e7e7e"}}>Subtotal: <Text style={{color:"black"}}>$210</Text> </Text>
       </View>
       <View style={styles.pendingbox}>
         <TouchableOpacity>
           <Text style={{color:"green"}}>DELIVERED</Text>
         </TouchableOpacity>
         <TouchableOpacity  style={styles.detailsbtn}>
           <Text style={{color:"black", fontWeight:"bold"}}>Details</Text>
         </TouchableOpacity>
       </View>
      </View>
      <View style={styles.headercontainer}>
        <View style={styles.boxcontainer}>
         <Text style={styles.boxtext}>Order #1524</Text>
         <Text style={styles.datetext}>18/05/2021</Text>
       </View>
       <View style={styles.textcontainer}>
         <Text style={styles.tracktext}>Tracking number: </Text>
         <Text>IK287368836</Text>
       </View>
       <View style={styles.quantitycontainer}>
         <Text style={{color:"#7e7e7e"}}>Quanlity: <Text style={{color:"black"}}>4</Text></Text>
         <Text style={{color:"#7e7e7e"}}>Subtotal: <Text style={{color:"black"}}>$410</Text> </Text>
       </View>
       <View style={styles.pendingbox}>
         <TouchableOpacity>
           <Text style={{color:"green"}}>DELIVERED</Text>
         </TouchableOpacity>
         <TouchableOpacity  style={styles.detailsbtn}>
           <Text style={{color:"black", fontWeight:"bold"}}>Details</Text>
         </TouchableOpacity>
       </View>
      </View>
      </ScrollView>
       </View>
  )
}

export default DeliveredScreen

const styles = StyleSheet.create({
   container:{
    flex:1,
  },
  headercontainer:{
    borderRadius:20,
  },
  headercontainer:{
    height:182,
    marginTop:20,
    width:'auto',
    backgroundColor:"#fff",
    marginLeft:20,
    marginRight:20,
     shadowColor: '#000',               // shadow color
    shadowOffset: { width: 0, height: 4 }, // shadow direction
    shadowOpacity: 3,                // transparency
    shadowRadius: 10,
    borderWidth:1,
    elevation:2,
    borderColor:"#e7e7e7cc",
    borderRadius:10
  },
  boxcontainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:20,
    marginTop:20,
  },
  boxtext:{
    fontSize:20,
    fontWeight:"bold",
  },
  datetext:{
    color:"#929090"
  },
  textcontainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:110,
    marginTop:20,
  },
  tracktext:{
    color:"#7e7c7c",
  },
  quantitycontainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:20,
    marginTop:20,
  },
  pendingbox:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:20,
    marginTop:20,
    alignItems:"center",
  },
  detailsbtn:{
    height:30,
    width:80,
    backgroundColor:"#fff",
    borderRadius:30,
    alignItems:"center",
    justifyContent:"center",
    borderWidth:1,
    borderColor:"black",
  }
})