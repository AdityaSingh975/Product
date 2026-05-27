import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItem,DrawerItemList } from "@react-navigation/drawer";
import { SafeAreaProvider } from "react-native-safe-area-context";
export default function CustomDrawer(props) {
  return (
    <SafeAreaProvider>
    <DrawerContentScrollView {...props}>
    
      {/* Profile Section */}
      <View style={{ padding: 20}}>
        <Image
          source={{ uri: "https://i.pravatar.cc/100" }}
          style={{ width: 60, height: 60, borderRadius: 30 }}
        />
        <Text style={{ fontWeight: "bold", marginTop: 10 }}>
          Sunie Pham
        </Text>
        <Text style={{ color: "gray" }}>
          sunie@gmail.com
        </Text>
      </View>
      <DrawerItemList {...props} />
      {/* Menu Items */}
   
      {/* <DrawerItem label="Discover" onPress={() => props.navigation.navigate("Main",{screen:"Search"})} /> */}
     

      {/* Divider */}
      <Text style={{ marginLeft: 20, marginTop: 20, color: "gray" }}>
        OTHER
      </Text>
{/* 
 

      {/* Bottom Theme Toggle */}
      <View style={{ marginTop: 30, padding: 20 }}>
        <TouchableOpacity>
          <Text>🌞 Light   🌙 Dark</Text>
        </TouchableOpacity>
      </View>

    </DrawerContentScrollView>
    </SafeAreaProvider>
  );
}