import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import { useNavigation } from '@react-navigation/native';
// import CheckBox from '@react-native-community/checkbox';
import Checkbox from '@react-native-community/checkbox'
const yourCartScreen = () => {
   const [checked, setChecked] = useState(false);

  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.headercontainer}>
        <TouchableOpacity onPress={() => navigation.navigate('FullProduct')}>
          <Image
            source={require('../Assests/lefticoncover.png')}
            style={styles.imageleftnav}
          />
        </TouchableOpacity>
        <Text style={styles.headertext}>Your Cart</Text>
      </View>

      {/* items */}
      <View style={styles.productcart}>
        <View style={{height:100, width:100, borderTopLeftRadius:20,borderBottomLeftRadius:20,alignItems:"center", backgroundColor:"#f1d8d8"}}>
            <View style={{backgroundColor:"#dddbdb", height:50, width:50, borderRadius:50, alignItems:"center", marginTop:20 }}>
          <Image
            source={require('../Assests/image87.png')}
            style={styles.cartimg}
          />
        </View>
        </View>

        <View style={{position:"absolute", left:110}}>
            <View style={{ flexDirection: 'row', gap: 40, top:10, }}>
          <Text style={{fontSize:20, fontWeight:"bold"}}>Sportwear Set</Text>
        <View style={styles.box} >
           <Checkbox
             value={checked}
        onValueChange={setChecked}
          />
        </View>
         
        </View>
        <Text style={{fontSize:20, fontWeight:"bold", marginTop:13}}>$ 80.00</Text>
        <View style={{flexDirection:"row"}}>
          <Text style={{marginTop:5, color:"#949494", fontSize:17}}>Size: L | Color: Cream</Text>
          <Text style={{marginTop:5, color:"#949494", fontSize:17, marginLeft:5, borderWidth:1, height:20, width:"55", borderRadius:20, textAlign:"center",}}> - 1 + </Text>
        </View>
        </View>
      </View>
      <View style={styles.productcart}>
        <View style={{height:100, width:100,borderTopLeftRadius:20,borderBottomLeftRadius:20,alignItems:"center", backgroundColor:"#ebebeb"}}>
            <View style={{backgroundColor:"#dddbdb", height:50, width:50, borderRadius:50, alignItems:"center", marginTop:20 }}>
          <Image
            source={require('../Assests/1.png')}
            style={styles.cartimg2}
          />
        </View>
        </View>

        <View style={{position:"absolute", left:110}}>
            <View style={{ flexDirection: 'row', gap: 25, top:10, }}>
          <Text style={{fontSize:20, fontWeight:"bold"}}>Turtleneck Sweater</Text>
          <View style={styles.box} >
           <Checkbox
             value={checked}
        onValueChange={setChecked}
          />
        </View>
        </View>
        <Text style={{fontSize:20, fontWeight:"bold", marginTop:13}}>$ 80.00</Text>
        <View style={{flexDirection:"row"}}>
          <Text style={{marginTop:5, color:"#949494", fontSize:17}}>Size: L | Color: Cream</Text>
          <Text style={{marginTop:5, color:"#949494", fontSize:17, marginLeft:5, borderWidth:1, height:20, width:"55", borderRadius:20, textAlign:"center",}}> - 1 + </Text>
        </View>
        </View>
      </View>
      <View style={styles.productcart}>
        <View style={{height:100, width:100,borderTopLeftRadius:20,borderBottomLeftRadius:20,alignItems:"center", backgroundColor:"#dbdbdbcb"}}>
            <View style={{backgroundColor:"#dddbdb", height:50, width:50, borderRadius:50, alignItems:"center", marginTop:20 }}>
          <Image
            source={require('../Assests/2.png')}
            style={styles.cartimg3}
          />
        </View>
        </View>

        <View style={{position:"absolute", left:110}}>
            <View style={{ flexDirection: 'row', gap: 40, top:10, }}>
          <Text style={{fontSize:20, fontWeight:"bold"}}>Sportwear Set</Text>
          <View style={styles.box} >
           <Checkbox
             value={checked}
        onValueChange={setChecked}
          />
        </View>
        </View>
        <Text style={{fontSize:20, fontWeight:"bold", marginTop:13}}>$ 80.00</Text>
        <View style={{flexDirection:"row"}}>
          <Text style={{marginTop:5, color:"#949494", fontSize:17}}>Size: L | Color: Cream</Text>
          <Text style={{marginTop:5, color:"#949494", fontSize:17, marginLeft:5, borderWidth:1, height:20, width:"55", borderRadius:20, textAlign:"center",}}> - 1 + </Text>
        </View>
        </View>
      </View>
      {/* all product price  */}
      <View style={styles.textheadercontainer}>
        <View style={styles.textcontainer}>
          <Text>Product price</Text>
          <Text>$110</Text>
        </View>
        <View style={styles.textcontainer}>
          <Text>Shipping</Text>
          <Text>Freeship</Text>
        </View>
        <View style={styles.textcontainer}>
          <Text>Subtotal</Text>
          <Text>$110</Text>
        </View>
        <TouchableOpacity style={styles.btn} onPress={()=>navigation.navigate('CheckOutAddress')}>
          <Text style={styles.processbtn}>Proceed to checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default yourCartScreen;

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
  productcart: {
    marginTop: 30,
    height: 100,
    width: 'auto',
    marginLeft: 20,
    marginRight: 20,
    backgroundColor: '#fff',
    elevation: 10,
    borderRadius: 20,
  },
  cartimg: {
    height: 100,
    width: 99,
    resizeMode: 'contain',
    marginTop:-20
  },
  cartimg3: {
    height: 100,
    width: 99,
    resizeMode: 'contain',
    marginTop:-20
  },
  cartimg2: {
    height: 100,
    width: 99,
    resizeMode: 'contain',
    marginTop:-20
  },
  box: {
    height: 20,
    width: 20,
    backgroundColor: '#ffffff',
    borderRadius: 5,
    borderWidth:1,
    alignItems:"center",
    justifyContent:"center",
    
  },
  textheadercontainer:{
    flex:1,
    backgroundColor:"#fff",
    elevation:10,
    marginTop:20,
    borderTopLeftRadius:20,
    borderTopRightRadius:20,
    padding:10,
  },
  textcontainer:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    marginLeft:20,
    marginRight:20,
    marginTop:10,
    borderBottomWidth:1,
    padding:10,
    borderColor:"#ebe8e8f5",
    margin:10


  },
  btn:{
       backgroundColor:"#000",
    height:40,
    width:"auto",
    marginLeft:40,
    marginRight:40,
    marginTop:20,
    borderRadius:30,
   alignItems:"center",
   justifyContent:"center",
  },
  processbtn:{
   color:"#fff",
   fontSize:15,
   fontWeight:"600",
  },
});
