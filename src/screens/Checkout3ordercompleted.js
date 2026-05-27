import { StyleSheet, Text, View,TouchableOpacity,Image } from 'react-native'
import React from 'react'

const Checkout3ordercompleted = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headercontainer}>
             <TouchableOpacity
               onPress={() => navigation.navigate('CheckOutAddress')}
             >
               <Image
                 source={require('../Assests/lefticoncover.png')}
                 style={styles.imageleftnav}
               />
             </TouchableOpacity>
             <Text style={styles.headertext}>Check out</Text>
           </View>
           <View style={{ alignItems: 'center', marginTop: 20 }}>
             <Image source={require('../Assests/Checkout2.png')} />
           </View>
         {/*orders*/}
         <View style={styles.ordersheader}>
          <Text style={styles.orderstext}>Order Completed</Text>
         </View>
     <View style={styles.ordercontainer}>
      <Image source={require("../Assests/order2.png")}/>
     </View>
     <View style={styles.ordertextcontainer}>
      <Text style={{fontSize:18 
      }}>Thank you for your purchase.</Text>
      <Text style={{fontSize:20, marginTop:5
      }}>You can view your order in ‘My Orders’</Text>
      <Text style={{fontSize:20, marginTop:5,
      }}>section</Text>
     </View>
      <View style={styles.btncontainer}>
         <TouchableOpacity style={styles.btn} onPress={()=>navigation.navigate('Bottomtab')}>
        <Text style={styles.btntext}>Continue shopping</Text>
       </TouchableOpacity>
      </View>
    </View>
  )
}

export default Checkout3ordercompleted

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor:"#fff"
  },
  headercontainer: {
    flexDirection: 'row',
    marginTop: 40,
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
  ordersheader:{
    marginTop:50,
    marginLeft:20,
  },
  orderstext:{
    fontSize:30,
    fontWeight:400,
  },
  ordercontainer:{
    marginTop:60,
    alignItems:"center",
    justifyContent:"center",
  },
  ordertextcontainer:{
    marginTop:50,
    alignItems:"center",
    justifyContent:'center',
  },
  btncontainer:{
    alignItems:"center",
    marginTop:140,
  },
  btn:{
    height:45,
    width:300,
    backgroundColor:"#000",
    alignItems:"center",
    justifyContent:'center',
    borderRadius:30,
  },
  btntext:{
    color:"#fff",
    fontSize:20,
  },
})