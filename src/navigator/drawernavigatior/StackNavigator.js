import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import SearchScreen from '../../screens/SearchScreen.js'
import Search from '../../screens/Search.js';
import BottomTabNavigation from '../../navigator/bottomtabnavigator/bottomtab.js';
import Search1 from '../../screens/Search1.js'
import Found from '../../screens/FoundResults.js';
import FullProduct from '../../screens/FullProduct.js';
import YourCart from '../../screens/yourCartScreen.js';
import Checkout from '../../screens/checkoutAddress.js';
import Checkout2 from '../../screens/checkout2payment.js';
import Checkout3 from '../../screens/Checkout3ordercompleted.js';
import Home from '../../screens/HomeScreen.js';
import Collection1 from '../../screens/Collection1.js'
import Collection2 from '../../screens/Collection2.js';
import Address from '../../screens/profileScreens/AddressScreen.js';
import Payment from '../../screens/profileScreens/Payment.js';
import Voucher from '../../screens/profileScreens/Voucher.js';
import MyWishList from '../../screens/profileScreens/MyWishist.js';
import Rating from '../../screens/profileScreens/RatingScreen.js';
import Logout from '../../screens/profileScreens/LogOut.js';
import ProfileScreen from '../../screens/ProfileScreen.js';
import ProfileSetting from '../../screens/profileScreens/ProfileSetting.js';
import Intro1 from '../../VerificationScreen/Intro1.js';
import Intro2 from '../../VerificationScreen/Intro2.js';
import Intro3 from '../../VerificationScreen/Intro3.js';
import Login from '../../VerificationScreen/Login.js';
import SignUp from '../../VerificationScreen/SignUp.js';
import ForgotPassword from '../../VerificationScreen/ForgotPassword.js';
import CreeateNewPassword from '../../VerificationScreen/CreateNewPassword.js';
import CreateNewPassword2 from '../../VerificationScreen/CreateNewPassword2.js';
import Well from '../../VerificationScreen/WelcomeScreen.js';
// import PasswordConfirm from '../../VerificationScreen/ForgotPassword.js';
import AddNewCard from '../../screens/profileScreens/AddNewCard.js';
import NewCard1 from '../../screens/profileScreens/NewCardPay.js';
import Settings from '../drawernavigatior/Settings.js';
import Support from '../drawernavigatior/Support.js';
import About from '../drawernavigatior/Aboutus.js';


const Stack = createStackNavigator();
const StackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName='SignUp'>
  <Stack.Screen name='Well' component={Well} options={{
              headerShown:false
            }}/>
      <Stack.Screen name='Intro1' component={Intro1} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Intro2' component={Intro2} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Intro3' component={Intro3} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Login' component={Login} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='SignUp' component={SignUp} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='CreateNewPassword' component={CreeateNewPassword} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='CreateNewPassword2' component={CreateNewPassword2} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='ForgotPassword' component={ForgotPassword} options={{
              headerShown:false
            }}/>
            {/* <Stack.Screen name='VerificationScreen1' component={VerificationScreen1} options={{
              headerShown:false
            }}/> */}
              <Stack.Screen name='Bottomtab' component={BottomTabNavigation} options={{
                  headerShown:false
              }}/>
              <Stack.Screen name='Home' component={Home} options={{
                headerShown:false
              }}/>
              <Stack.Screen name='Search1' component={Search} options={{
                headerShown:false
              }}/>
              <Stack.Screen name='SearchScreen' component={SearchScreen} options={{
                headerShown:false
              }}/>
              <Stack.Screen name='Found' component={Found} options={{
                headerShown:false
              }}/>
              <Stack.Screen name='FullProduct' component={FullProduct} options={{
                headerShown:false
              }}/>
            <Stack.Screen name='YourCart' component={YourCart} options={{
              headerShown:false
            }}/>
            <Stack.Screen name="CheckOutAddress" component={Checkout} options={{
              headerShown:false,
            }}/>
            <Stack.Screen name='checkout2' component={Checkout2} options={{
              headerShown:false
            }}/>
            <Stack.Screen name="Checkout3" component={Checkout3} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Collection1' component={Collection1} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Collection2' component={Collection2} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Address' component={Address} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Payment' component={Payment} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Voucher' component={Voucher} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='MyWishList' component={MyWishList} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Rating' component={Rating} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='Log Out' component={Logout} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='ProfileScreen' component={ProfileScreen} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='ProfileSetting' component={ProfileSetting} options={{
              headerShown:false
            }}/>
            <Stack.Screen name='AddNewCard' component={AddNewCard} options={{
              headerShown:false
            }}/>
          <Stack.Screen name='NewCard1' component={NewCard1} options={{
            headerShown:false
          }}/>
          <Stack.Screen name='Settings' component={Settings} options={{
            headerShown:false
          }}/>
          <Stack.Screen name='Support' component={Support} options={{
            headerShown:false
          }}/>
          <Stack.Screen name='About' component={About} options={{
            headerShown:false
          }}/>
          </Stack.Navigator>
  )
}

export default StackNavigator

const styles = StyleSheet.create({})