import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { MultiSelect } from 'react-native-element-dropdown';
import Checkbox from '@react-native-community/checkbox';
const checkoutAddress = ({ navigation }) => {
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [checked, setChecked] = useState(false);
  const countries = [
    { label: 'India', value: 'india' },
    { label: 'USA', value: 'usa' },
    { label: 'Canada', value: 'canada' },
    { label: 'Australia', value: 'australia' },
    { label: 'Germany', value: 'germany' },
  ];
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.headercontainer}>
          <TouchableOpacity onPress={() => navigation.navigate('YourCart')}>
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

        {/* Shipping */}

        <View style={{ marginLeft: 20, marginRight: 20, marginTop: 20 }}>
            <Text style={{fontSize:10}}>STEP 1</Text>
          <Text style={styles.shippingtext}>Shipping</Text>
        </View>
        <View style={styles.shipping}>
          <TextInput
            placeholder="First name *"
            placeholderTextColor={'#706d6d'}
            style={styles.textinputunderline}
          />
          <TextInput
            placeholder="Last name *"
            placeholderTextColor={'#706d6d'}
            style={styles.textinputunderline}
          />
          <MultiSelect
            style={styles.textinputunderline1}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            data={countries}
            labelField="label"
            valueField="value"
            placeholder="Choose Countries *"
            value={selectedCountries}
            onChange={item => {
              setSelectedCountries(item);
            }}
          />
          <TextInput
            placeholder="Street name *"
            placeholderTextColor={'#706d6d'}
            style={styles.textinputunderline}
          />
          <TextInput
            placeholder="City *"
            placeholderTextColor={'#706d6d'}
            style={styles.textinputunderline}
          />
          <TextInput
            placeholder="State / Province"
            placeholderTextColor={'#706d6d'}
            style={styles.textinputunderline}
          />
          <TextInput
            placeholder="Zip-code/pin code *"
            placeholderTextColor={'#706d6d'}
            style={styles.textinputunderline}
          />
          <TextInput
            placeholder="Phone number *"
            placeholderTextColor={'#706d6d'}
            style={[styles.textinputunderline]}
          />
        </View>
        <View style={styles.shippingmethod}>
          <Text style={styles.shippingmethodtext}>Shipping method</Text>
        </View>

        <View style={styles.minboxcontainer}>
          <View style={{ marginTop: 10 }}>
            <View style={styles.circlebox}>
              <View style={styles.circlecheck}>
                <View style={styles.circledot}></View>
              </View>
            </View>
          </View>
          <View style={styles.minbox}>
            <Text
              style={{ marginLeft: 28, textAlign: 'center', marginTop: -10 }}
            >
              Free
            </Text>
            <Text style={{ marginRight: 140, marginTop: -10 }}>
              Delivery to home
            </Text>
          </View>
          <Text style={{ marginLeft: 25, marginTop: 8 }}>
            Delivery from 3 to 7 business days
          </Text>
        </View>
        <View style={styles.minboxcontainer1}>
          <View style={{ marginTop: 10 }}>
            <View style={styles.circlebox}>
              <View style={styles.circlecheck}>
                <View style={styles.circledot}></View>
              </View>
            </View>
          </View>
          <View style={styles.minbox}>
            <Text
              style={{ marginLeft: 28, textAlign: 'center', marginTop: -10 }}
            >
              Free
            </Text>
            <Text style={{ marginRight: 140, marginTop: -10 }}>
              Delivery to home
            </Text>
          </View>
          <Text style={{ marginLeft: 25, marginTop: 8 }}>
            Delivery from 3 to 7 business days
          </Text>
        </View>
        <View style={styles.minboxcontainer1}>
          <View style={{ marginTop: 10 }}>
            <View style={styles.circlebox}>
              <View style={styles.circlecheck}>
                <View style={styles.circledot}></View>
              </View>
            </View>
          </View>
          <View style={styles.minbox}>
            <Text
              style={{ marginLeft: 28, textAlign: 'center', marginTop: -10 }}
            >
              Free
            </Text>
            <Text style={{ marginRight: 140, marginTop: -10 }}>
              Delivery to home
            </Text>
          </View>
          <Text style={{ marginLeft: 25, marginTop: 8 }}>
            Delivery from 3 to 7 business days
          </Text>
        </View>
        <Text
          style={{
            marginLeft: 20,
            fontSize: 20,
            fontWeight: 'bold',
            marginTop: 15,
          }}
        >
          Coupon Code
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginLeft: 20,
            marginRight: 20,
            backgroundColor: '#d1d1d1',
            borderRadius: 10,
            padding: 10,
            marginTop: 15,
          }}
        >
          <TextInput placeholder="Have a code? type it here..." />
          <Text style={{ color: 'green', marginRight: 5 }}>Validate</Text>
        </View>
        {/* billing address */}
        <Text
          style={{
            marginLeft: 20,
            fontSize: 20,
            fontWeight: 'bold',
            marginTop: 15,
          }}
        >
          Billing Address
        </Text>
        <View style={{flexDirection:"row", alignItems:"center",marginLeft:20,marginRight:20,marginTop:10 }}>
          <Checkbox value={checked} onValueChange={setChecked} />
          <Text style={{marginLeft:10}}>Copy address data from shipping</Text>
        </View>
        <TouchableOpacity style={styles.paymentbtn} onPress={()=>navigation.navigate('checkout2')}>
            <Text style={{color:"#fff", fontWeight:"bold", fontSize:17}}>Continue to payment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default checkoutAddress;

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
  shipping: {
    marginLeft: 20,
    marginRight: 10,
    marginTop: 20,
  },
  shippingtext: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  shippingmethod: {
    marginLeft: 20,
    marginTop: 20,
  },
  shippingmethodtext: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    padding: 15,
    marginLeft: -10,
  },
  textinputunderline: {
    fontSize: 18,
    fontWeight: '400',
    borderBottomWidth: 2,
    borderBottomColor: '#dddddd',
    paddingVertical: 8,
    marginRight: 30,
    borderColor: '#dfdede',
    marginTop: 15,
  },
  textinputunderline1: {
    fontSize: 15,
    fontWeight: '400',
    borderBottomWidth: 1,
    marginRight: 30,
    borderColor: '#dfdede',
    marginTop: 15,
    padding: 10,
  },
  placeholderStyle: {
    marginLeft: -10,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#706d6d',
  },
  circlebox: {
    height: 18,
    width: 18,
    backgroundColor: '#fafafa',
    borderRadius: '50%',
    borderWidth: 1,
    borderColor: '#c4c4c4',
    alignItems: 'center',
  },
  circlecheck: {
    height: 18,
    width: 18,
    backgroundColor: '#1c882e',
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#535252',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circledot: {
    height: 6,
    width: 6,
    backgroundColor: '#FFF',
    borderRadius: 50,
  },
  minboxcontainer: {
    marginLeft: 20,
    marginRight: 20,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    padding: 10,
    borderColor: '#c4c1c1',
    backgroundColor: '#d8d8d8',
  },
  minboxcontainer1: {
    marginLeft: 20,
    marginRight: 20,
    // borderBottomWidth:1,
    // borderTopWidth:1,
    padding: 10,
    borderColor: '#cecece',
  },
  minbox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -15,
  },
  paymentbtn:{
    height:40,
    width:"auto",
    backgroundColor:"#201e1e",
    marginTop:40,
    marginBottom:20,
    marginLeft:20,
    marginRight:20,
    borderRadius:20,
    alignItems:"center",
    justifyContent:"center",
  },
});
