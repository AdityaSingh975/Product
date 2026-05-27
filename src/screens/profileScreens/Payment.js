import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
const checkout2payment = ({ navigation }) => {
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.headercontainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('CheckOutAddress')}
          >
            <Image
              source={require('../../Assests/lefticoncover.png')}
              style={styles.imageleftnav}
            />
          </TouchableOpacity>
          <Text style={styles.headertext}>Payment</Text>
        </View>
        {/* choose your card */}
        <View style={styles.choosecaeds}>
          <Text style={{ fontSize: 20, fontWeight: '500' }}>
            Card Management
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddNewCard')}>
            <Text style={{ color: 'red' }}>Add new+</Text>
          </TouchableOpacity>
        </View>
        <View>
          <ScrollView horizontal={true}>
            <View
              style={{ flexDirection: 'row', marginRight: 20, marginTop: 30 }}
            >
              <Image source={require('../../Assests/Frame33244.png')} />
              <Image
                source={require('../../Assests/Group318.png')}
                style={{ height: 190, width: 330, borderRadius: 10 }}
              />
            </View>
          </ScrollView>
        </View>
        <Text style={{ marginLeft: 20, marginTop:30 }}>or check out with</Text>
        <View style={styles.cardslisthead}>
          <View style={styles.cardslist}>
            <Image source={require('../../Assests/PayPal.png')} />
          </View>
          <View style={styles.cardslist}>
            <Image source={require('../../Assests/visa-logo.png')} />
          </View>
          <View style={styles.cardslist}>
            <Image source={require('../../Assests/Mastercard.png')} />
          </View>
          <View style={styles.cardslist}>
            <Image source={require('../../Assests/Alipay.png')} />
          </View>
          <View style={[styles.cardslist, { backgroundColor: '#285be7' }]}>
            <Image source={require('../../Assests/AMEX.png')} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default checkout2payment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
  paymethod: {
    height: 50,
    width: 90,
    backgroundColor: '#ebebeb',
    marginTop: 30,
    elevation: 10,
    margin: 5,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cards: {
    flexDirection: 'row',
    marginLeft: 20,
    marginRight: 20,
    gap: 10,
  },
  choosecaeds: {
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
  },
  cardslisthead: {
    flexDirection: 'row',
    marginLeft: 20,
    marginRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:30
  },
  cardslist: {
    height: 40,
    width: 55,
    backgroundColor: '#fff',
    elevation: 10,
    margin: 5,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalproductcount: {
    marginTop: 40,
    backgroundColor: '#f1f1f1',
    elevation: 10,
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    marginLeft: 10,
    marginRight: 10,
  },
});
