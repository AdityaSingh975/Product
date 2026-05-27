import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import React,{useState} from 'react';

import Checkbox from '@react-native-community/checkbox';
const checkout2payment = ({ navigation }) => {
    
      const [checked, setChecked] = useState(false);
  return (
    <ScrollView>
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
        <Text style={styles.headertext}>Your Cart</Text>
      </View>
      <View style={{ alignItems: 'center', marginTop: 20 }}>
        <Image source={require('../Assests/Checkout2.png')} />
      </View>
    {/* payment */}

     <View style={{ marginLeft: 20, marginRight: 20, marginTop: 20 }}>
                <Text style={{fontSize:10}}>STEP 2</Text>
              <Text style={styles.shippingtext}>Payment</Text>
            </View>

            {/* card */}
       <View style={styles.cards}>
         <View style={styles.paymethod}>
            <Image source={require('../Assests/Moneyicon.png')}/>
            <Text style={{marginTop:4}}>Cash</Text>
        </View>
         <View style={[styles.paymethod,{backgroundColor:"#332d2d"}]}>
            <Image source={require("../Assests/CreditCardIcon.png")} />
        <Text style={{color:"#fff", marginTop:4}}>Credit Card</Text>
        </View>
         <View style={styles.paymethod}>
            <Image source={require("../Assests/3dot.png")}/>
        </View>
       </View>

       {/* choose your card */}
       <View style={styles.choosecaeds}>
        <Text style={{fontSize:20, fontWeight:"500"}}>Choose your card</Text>
        <TouchableOpacity>
            <Text style={{color:"red"}}>Add new+</Text>
        </TouchableOpacity>
       </View>
       <View>
         <ScrollView horizontal={true}>
          <View style={{flexDirection:"row", marginRight:20, marginTop:30}}>
              <Image source={require("../Assests/Frame33244.png")}/>
            <Image  source={require("../Assests/Group318.png")} style={{height:190,width:330, borderRadius:10}}/>
          </View>
        </ScrollView>
       </View>
        <Text style={{marginLeft:20,}}>or check out with</Text>
        <View style={styles.cardslisthead}>
            <View style={styles.cardslist}>
                <Image source={require("../Assests/PayPal.png")}/>
            </View>
            <View style={styles.cardslist}>
                <Image  source={require("../Assests/visa-logo.png")}/>
            </View>
            <View style={styles.cardslist}>
                <Image  source={require("../Assests/Mastercard.png")}/>
            </View>
            <View style={styles.cardslist}>
                <Image  source={require("../Assests/Alipay.png")}/>
            </View>
            <View style={[styles.cardslist,{backgroundColor:"#285be7"}]}>
                <Image  source={require("../Assests/AMEX.png")} />
            </View>
        </View>
        <View style={styles.totalproductcount}>
            <View style={{flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginLeft:20,
                marginRight:20,
                marginTop:20,
                borderBottomWidth:1,
                borderColor:"#e2dede",
                padding:20,
                
            }}>
                <Text  style={{color:"#c2c2c2", marginLeft:-20, }}>Product price</Text>
                <Text style={{marginRight:-15}}>$110</Text>
            </View>
            <View style={{flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginLeft:20,
                marginRight:20,
                marginTop:20,
                borderBottomWidth:1,
                borderColor:"#e2dede",
                padding:20,
                
            }}>
                <Text style={{color:"#c2c2c2", marginLeft:-20 }}>Shipping</Text>
                <Text style={{marginRight:-15,fontSize:15, fontWeight:"500"}}>Freeship</Text>
            </View>
            <View style={{flexDirection:"row", alignItems:"center", justifyContent:"space-between", marginLeft:20,
                marginRight:20,
                marginTop:20,
                borderBottomWidth:1,
                borderColor:"#e2dede",
                padding:20,
                
            }}>
                <Text style={{color:"#141313",fontWeight:"bold",fontSize:20, marginLeft:-20, }}>Subtotal</Text>
                <Text style={{marginRight:-15, fontSize:20, fontWeight:"bold"}}>$110</Text>
            </View>
       
        <View style={{marginTop:30, flexDirection:"row", marginLeft:20, alignItems:"center", }}>
             
                <Checkbox value={checked} onValueChange={setChecked} style={{borderWidth:1}}/>
         
            <Text style={{fontSize:18, color:"#757171"}}>I agree to <Text style={{textDecorationLine:"underline"}}>Terms and conditions</Text></Text>
        </View> 
        <TouchableOpacity style={{height:40, width:"auto",marginLeft:20, marginRight:20,marginTop:60,borderRadius:20, alignItems:"center",marginBottom:20, justifyContent:'center', backgroundColor:"#111010"}} onPress={()=>navigation.navigate('Checkout3')}>
            <Text style={{color:"#fff", fontSize:20, fontWeight:"bold"}}>Place my order</Text>
        </TouchableOpacity>
        </View>
    </View>
    </ScrollView>
  );
};

export default checkout2payment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:"#fff"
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
    shippingtext: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  paymethod:{
    height:50,
    width:90,
    backgroundColor:"#ebebeb",
    marginTop:30,
    elevation:10,
    margin:5,
   borderRadius:5,
   alignItems:"center",
   justifyContent:"center",
  },
  cards:{
    flexDirection:"row", 
     marginLeft:20,
    marginRight:20,
    gap:10
  },
  choosecaeds:{
    marginTop:40,
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:20,
  },
  cardslisthead:{
    flexDirection:"row",
     marginLeft:20,
    marginRight:20,
    alignItems:"center",
    justifyContent:"center",
    
  },
  cardslist:{
    height:40,
    width:55,
    backgroundColor:"#fff",
    elevation:10,
   margin:5,
    borderRadius:10,
    marginTop:20,
    alignItems:"center",
    justifyContent:"center",
  },
  totalproductcount:{
    marginTop:40,
    backgroundColor:"#f1f1f1",
    elevation:10,
    borderTopRightRadius:10,
    borderTopLeftRadius:10,
    marginLeft:10,
    marginRight:10
  },
});
