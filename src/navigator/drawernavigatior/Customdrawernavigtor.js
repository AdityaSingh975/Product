import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {DrawerContentScrollView, DrawerItemList, DrawerItem} from '@react-navigation/drawer'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native';
const Customdrawernavigtor = (props) => {
    const navigation = useNavigation();
  return (
   <SafeAreaProvider>
    <DrawerContentScrollView {...props}>
        {/* profile Section  */}
    <View  style={{ padding: 20, flexDirection:"row", gap:20, alignItems:"center", marginLeft:20, marginTop:20}}>
         <Image source={require("../../Assests/profileicon.png")} style={styles.profileimg}/>
        <View>
              <Text style={{ fontWeight: "bold",  }}>
          Sunie Pham
        </Text>
        <Text style={{ color: "gray", marginTop:5 }}>
          sunie@gmail.com
        </Text>
        </View>
    </View>

    {/* menu items */}
    <DrawerItemList {...props}/>
    <Text style={{marginLeft:10, fontSize:17}}>OTHER</Text>
     <DrawerItem
        label="Settings"
        onPress={() => navigation.navigate('Settings')}
        icon={()=>(
          <Image source={require("../../Assests/setting.png")}/>
        )}
      />
      <DrawerItem
      label="Support"
      onPress={()=>navigation.navigate("Support")}
        icon={()=>(
          <Image source={require("../../Assests/Message_light.png")}/>
        )}
      />
      <DrawerItem
      label="About us"
      onPress={()=>navigation.navigate("About")}
        icon={()=>(
          <Image source={require("../../Assests/Line.png")}/>
        )}
      />
    </DrawerContentScrollView>
   </SafeAreaProvider>
  )
}

export default Customdrawernavigtor

const styles = StyleSheet.create({
    profileimg:{
          height:52,
        width:52,
        backgroundColor:"#fff",
        borderRadius:50,
        resizeMode:"cover"
    },
})