import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
const checkout2payment = ({ navigation }) => {
  return (
    <ScrollView>
      <View style={styles.container}>
        <View style={styles.headercontainer}>
          <TouchableOpacity onPress={()=>navigation.navigate('Payment')}>
            <Image
              source={require('../../Assests/lefticoncover.png')}
              style={styles.imageleftnav}
            />
          </TouchableOpacity>
          <Text style={styles.headertext}>Add new card</Text>
        </View>
        {/* choose your card */}

        <View style={{ flexDirection: 'row', marginRight: 20, marginTop: 30 }}>
          <Image
            source={require('../../Assests/Group33129.png')}
            style={{ marginLeft: 20, marginRight: 20 }}
          />
        </View>

        
          <Text style={{ top: 45, marginLeft: 20, margin: 15 }}>
            Cardholder Name
          </Text>
          <View style={styles.input}>
            <TextInput
              placeholder="Sunie Pham"
              placeholderTextColor={'#1d1c1c'}
              style={{ marginLeft: 10 }}
            />
          </View>
          <Text style={{ top: 65, marginLeft: 20, margin: 15 }}>
            Card Number
          </Text>
          <View style={styles.input1}>
            <TextInput
              placeholder="5412363272837284"
              placeholderTextColor={'#1d1c1c'}
              style={{ marginLeft: 10 }}
            />
          </View>
          <View
            style={{
              top: 110,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginLeft: 20,
              marginRight: 20,
            }}
          >
            <Text style={{ color: '#b3b3b3' }}>Expires</Text>
            <Text style={{ color: '#b3b3b3' }}>CVV</Text>
          </View>
          <View style={styles.expire}>
           <View  style={{
                backgroundColor: '#e2e2e2',
                height: 40,
                width:120,
                borderRadius: 10,
              }}>
             <TextInput
              placeholder="03/23"
              placeholderTextColor={'#000'}
             style={{left:10}}
            />
           </View>
          <View  style={{
                backgroundColor: '#e2e2e2',
                height: 40,
                width:120,
                borderRadius: 10,
              }}>
              <TextInput placeholder="999" placeholderTextColor={'#000'} style={{left:10}}/>
          </View>
          </View>
             <View style={{alignItems:"center", justifyContent:"center", marginTop:30}}>
                 <TouchableOpacity  style={{
                backgroundColor: '#0a0a0a',
                height: 40,
                width:190,
                borderRadius: 20,
                alignItems:"center",
                justifyContent:"center",
                padding:10
              }} onPress={()=>navigation.navigate('NewCard1')}>
            <Text style={{fontSize:20, color:"#fff", fontWeight:"bold", marginTop:-2}}>Add card</Text>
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
    marginLeft: -20,
  },
  input: {
    backgroundColor: '#e2e2e2',
    height: 40,
    marginLeft: 20,
    marginRight: 20,
    top: 50,
    borderRadius: 10,
  },
  input1: {
    backgroundColor: '#e2e2e2',
    height: 40,
    marginLeft: 20,
    marginRight: 20,
    top: 70,
    borderRadius: 10,
  },
  expire: {
    flexDirection: 'row',
    marginTop: 120,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 30,
    marginRight: 30,
  },
});
