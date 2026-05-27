import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'

import TopTab from '../../src/navigator/toptabnavigation/TopTabNavigation';
const OrderScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
          <View style={styles.header}>
                  <TouchableOpacity>
                    <Image source={require('../Assests/Drawersidebar.png')} />
                  </TouchableOpacity>
                  <Text style={styles.headertext}>My Orders</Text>
                  <View style={styles.notify}>
                    <Image source={require('../Assests/Notification.png')} />
                    <Text style={styles.notifytext}>0</Text>
                  </View>
                </View>
            <View style={styles.tabbar}>
              {/* <Toptab/> */}
              <TopTab/>
              
            </View>
    </View>
  )
}

export default OrderScreen


const styles = StyleSheet.create({
     container: {
    flex: 1, // important!
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
  },
  headertext: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
  },
  notifytext: {
    position: 'absolute',
    marginLeft: 14,
    color: 'red',
  },
  tabbar:{
    flex:1,
  
  }
})