import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { useNavigation, DrawerActions } from '@react-navigation/native';

const Home = ({navigation}) => {
  // const navigation = useNavigation()
  const data = [
    {
      id: '1',
      title: 'Turtleneck Sweater',
      price: '$ 39.99',
      image: require('../Assests/flatlist1.png'),
    },
    {
      id: '2',
      title: 'Long Sleeve Dress',
      price: '$ 45.00',
      image: require('../Assests/flatlist2.png'),
    },
    {
      id: '3',
      title: 'Sportwear Set',
      price: '$ 80.00',
      image: require('../Assests/flatlist3.png'),
    },

    {
      id: '4',
      title: 'Turtleneck Sweater',
      price: '$ 39.99',
      image: require('../Assests/flatlist1.png'),
    },
    {
      id: '5',
      title: 'Long Sleeve Dress',
      price: '$ 45.00',
      image: require('../Assests/flatlist2.png'),
    },
    {
      id: '6',
      title: 'Sportwear Set',
      price: '$ 80.00',
      image: require('../Assests/flatlist3.png'),
    },
  ];

  const Userdata = [
    {
      id: '1',
      image: require('../Assests/Maskgroup.png'),
      title: 'White fashion hoodie',
      price: '$ 29.00',
    },
    {
      id: '2',
      image: require('../Assests/Maskgroup2.png'),
      title: 'Cotton T-shirt',
      price: '$ 30.00',
    },
  ];
    const openDrawer = () => {
    navigation.dispatch(
      DrawerActions.openDrawer()
    );
  };
  return (
    
    <View style={styles.container}>

        <View style={styles.header}>
       <TouchableOpacity onPress={()=>navigation.openDrawer()}>
           <Image source={require('../Assests/Drawersidebar.png')} />
       </TouchableOpacity>
          <Text style={styles.headertext}>Gemstore</Text>
          <View style={styles.notify}>
            <Image source={require('../Assests/Notification.png')} />
            <Text style={styles.notifytext}>0</Text>
          </View>
        </View>
              <ScrollView>
        {/* Header */}
        <View style={styles.collection}>
          <View style={styles.collectionimg}>
            <View style={styles.mainimg}>
              <Image
                source={require('../Assests/Vector2.png')}
                style={styles.collectionimgtext}
              />
            </View>
            <Text style={styles.collectiontext}>Women</Text>
          </View>

          <View style={styles.collectionimg}>
            <View style={styles.mainimg}>
              <Image
                source={require('../Assests/Vector.png')}
                style={styles.collectionimgtext}
              />
            </View>
            <Text style={styles.collectiontext}>Men</Text>
          </View>

          <View style={styles.collectionimg}>
            <View style={styles.mainimg}>
              <Image
                source={require('../Assests/Vector3.png')}
                style={styles.collectionimgtext}
              />
            </View>
            <Text style={styles.collectiontext1}>Accessories</Text>
          </View>

          <View style={styles.collectionimg}>
            <View style={styles.mainimg}>
              <Image
                source={require('../Assests/beauty.png')}
                style={styles.collectionimgtext}
              />
            </View>
            <Text style={styles.collectiontext}>Beauty</Text>
          </View>
        </View>
        <View>
          <Image
            source={require('../Assests/ads.png')}
            style={styles.midcontainer}
          />
          <Text style={styles.midtextcontainer}>
            Autumn {'\n'}Collection {'\n'} 2022{' '}
          </Text>
        </View>
        <View style={styles.feature}>
          <Text style={styles.featuretext}>Feature Products</Text>
          <Text style={styles.showtext}>Show all</Text>
        </View>
        <View>
          <FlatList
            horizontal={true}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            data={data}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.flatlistcontainer}>
                <View style={styles.flatlistmain}>
                  <View style={styles.imgcontainer}>
                    <Image source={item.image} style={styles.flatlistimg} />
                  </View>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.price}>{item.price}</Text>
                </View>
              </View>
            )}
          />
        </View>
        <View style={styles.imgbanner}>
          <Text style={styles.imgtext}>
            NEW COLLECTION{'\n'}HANG OUT{'\n'} & PARTY
          </Text>
          <View style={styles.imgbg}>
            <Image source={require('../Assests/imagebanner.png')} />
          </View>
        </View>
        <View style={styles.feature1}>
          <Text style={styles.featuretext}>Recommended</Text>
          <Text style={styles.showtext}>Show all</Text>
        </View>
        <View style={styles.framecontainer}>
          <Text style={styles.frametext}>Frame 33187</Text>
        </View>
        <View style={styles.recommendedcontainer}>
          <FlatList
            data={Userdata}
            horizontal={true}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.reccontainer}>
                <View>
                  <Image source={item.image} />
                </View>
                <View style={styles.textcontainer}>
                  <Text style={styles.textreco}>{item.title}</Text>
                  <Text style={styles.pricereco}>{item.price}</Text>
                </View>
              </View>
            )}
          />
        </View>
        <View style={styles.feature1}>
          <Text style={styles.featuretext}>Top Collection</Text>
          <TouchableOpacity onPress={()=>navigation.navigate("Collection1")}>
            <Text style={styles.showtext}>Show all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topcollection}>
          <View style={styles.texttopcoll}>
            <Text style={styles.toptext}>| Sale up to 40% {'\n'} </Text>
            <Text style={styles.topmaintext}>FOR SLIM {'\n'}& BEAUTY</Text>
          </View>

          <View style={styles.topcollimg}>
            <Image
              source={require('../Assests/Maskgroup3.png')}
              style={styles.topimgco}
            />
          </View>
        </View>
        <View style={styles.topcollection1}>
          <View style={styles.texttopcoll}>
            <Text style={styles.toptext1}>
              | Summer Collection 2021 {'\n'}{' '}
            </Text>
            <Text style={styles.topmaintext1}>
              Most sexy{'\n'}& fabulous{'\n'}design{' '}
            </Text>
          </View>
          <View style={styles.topcollimg1}>
            <Image
              source={require('../Assests/img69.png')}
              style={styles.topimgco}
            />
          </View>
        </View>
        {/* bottom  */}
        <View style={styles.footer}>
          <View style={styles.bottomMain}>
            <View style={styles.bottomcontainer}>
              <Image source={require('../Assests/mask9.png')} />
            </View>
            <View style={styles.bottomtext}>
              <Text style={styles.textbtn}>T-Shirts</Text>
            </View>
            <View style={styles.bottomtextcontainer}>
              <Text style={styles.textbtn1}>
                The {'\n'}Office {'\n'}Life
              </Text>
            </View>
          </View>
          <View style={styles.bottomMain1}>
            <View style={styles.bottomcontainer1}>
              <Image
                source={require('../Assests/mask8.png')}
                style={styles.footerstyleimg}
              />
            </View>
            <View style={styles.bottomtext2}>
              <Text style={styles.textbtn}>Dresses</Text>
            </View>
            <View style={styles.bottomtextcontainer1}>
              <Text style={styles.textbtn1}>Elegant {'\n'}Design</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
  },
  notifytext: {
    position: 'absolute',
    marginLeft: 14,
    color: 'red',
  },
  headertext: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'black',
  },
  collection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    margin: 20,
  },
  collectionimg: {
    borderWidth: 2,
    borderColor: 'black',
    height: 45,
    width: 45,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collectionimgtext: {
    tintColor: '#f5eeee',
  },
  mainimg: {
    borderWidth: 2,
    borderColor: 'black',
    height: 38,
    width: 38,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderStartColor: 'black',
    backgroundColor: '#201f1f',
  },
  collectiontext: {
    position: 'absolute',
    marginTop: 70,
    width: 60,
    textAlign: 'center',
  },
  collectiontext1: {
    position: 'absolute',
    marginTop: 70,
    marginLeft: 30,
    marginRight: 30,
    width: 90,
    textAlign: 'center',
  },
  midcontainer: {
    height: 150,
    width: 'auto',
    backgroundColor: 'pink',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
    borderRadius: 20,
  },
  midtextcontainer: {
    textAlign: 'center',
    marginTop: -150,
    marginLeft: 180,
    fontSize: 30,
    color: '#fff',
    fontWeight: 'bold',
    padding: 10,
  },
  feature: {
    flexDirection: 'row',
    marginTop: 60,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 35,
    marginRight: 35,
  },
  featuretext: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  flatlistimg: {
    height: 135,
    width: 100,
    backgroundColor: '#d6d2d2',
    borderRadius: 10,
  },
  title: {
    marginTop: 5,
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  price: {
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 15,
    marginTop: 3,
  },
  flatlistcontainer: {
    flexDirection: 'row',
  },
  imgcontainer: {
    margin: 10,
  },
  imgbanner: {
    height: 160,
    width: 'auto',
    marginTop: 10,
    flexDirection: 'row',
    backgroundColor: '#dfdfdf',
  },
  imgbg: {
    height: 120,
    width: 'auto',
    backgroundColor: '#cccccc',
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginLeft: 70,
  },
  imgtext: {
    fontSize: 20,
    marginTop: 20,
    lineHeight: 35,
    marginLeft: 20,
  },
  feature1: {
    flexDirection: 'row',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 30,
    marginRight: 30,
  },
  reccontainer: {
    flexDirection: 'row',
    margin: 10,
  },
  textreco: {
    lineHeight: 25,
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  pricereco: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  textcontainer: {
    marginTop: 10,
  },
  framecontainer: {
    marginTop: 20,
    marginLeft: 10,
  },
  frametext: {
    fontSize: 15,
    color: '#bdbdbd',
  },
  topcollection: {
    marginTop: 40,
    flexDirection: 'row',
    height: 140,
    width: 'auto',
    backgroundColor: '#f1f1f1',
    marginLeft: 30,
    marginRight:30,
    borderRadius: 10,
  },
  topcollimg: {
    marginTop: 25,
    marginLeft: 50,
    backgroundColor: '#dad6d6',
    height: 90,
    width: 90,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topimgco: {
    marginLeft: 35,
  },
  texttopcoll: {
    marginTop: 10,
    marginLeft: 10,
  },
  topmaintext: {
    marginTop: 10,
    marginLeft: 20,
    fontSize: 20,
    lineHeight: 35,
    color: '#b9b9b9',
  },
  toptext: {
    marginLeft: 10,
    fontSize: 20,
    fontWeight: '400',
    color: '#b9b9b9',
  },
  topcollection1: {
    marginTop: 20,
    flexDirection: 'row',
    height: 210,
    width: 'auto',
    backgroundColor: '#f1f1f1',
    marginLeft: 30,
    marginRight:30,
    borderRadius: 10,
  },
  topcollimg1: {
    marginTop: 50,
    marginLeft: -10,
    backgroundColor: '#dbd9d9',
    height: 90,
    width: 90,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toptext1: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: '400',
    color: '#cecbcb',
  },
  topmaintext1: {
    marginTop: 10,
    marginLeft: 20,
    fontSize: 20,
    lineHeight: 35,
    color: '#1a1919',
  },
  bottomMain: {
    flexDirection: 'row',
    marginLeft: 5,
  },
  bottomcontainer: {
    backgroundColor: '#979595',
    height: 195,
    width: 150,
    marginTop: 10,
    marginLeft: 20,
    marginRight: 30,
    borderRadius: 10,
    backgroundColor: '#d1d0d0',
  },
  bottomtext: {
    marginTop: 50,
    marginLeft: -100,
  },
  bottomtextcontainer: {
    marginTop: 80,
    marginLeft: -45,
  },
  textbtn: {
    color: '#8a8686',
  },
  textbtn1: {
    color: '#0f0f0f',
    fontWeight: 'bold',
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
   
  },
  bottomMain1: {
    flexDirection: 'row',
    marginLeft: 20,
  },
  bottomcontainer1: {
    backgroundColor: '#979595',
    height: 195,
    width: 150,
    marginTop: 10,
    marginLeft: 30,
    marginRight: 30,
    borderRadius: 10,
    backgroundColor: '#d1d0d0',
  },
  footerstyleimg: {
    marginLeft: 50,
  },
  bottomtext2: {
    marginTop: 50,
    marginLeft: -170,
  },
  bottomtextcontainer1: {
    marginTop: 80,
    marginLeft: -40,
  },
});
