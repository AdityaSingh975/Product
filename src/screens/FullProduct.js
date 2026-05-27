import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { Rating } from 'react-native-ratings';
import Review from '../screens/ReviewsRating';
import SimilarProduct from '../screens/SimilarProduct';
// description

const Description = () => {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.destext}>
        <Text style={styles.textdes}>
          Sportswear is no longer under culture, it is no longer indie or
          cobbled together as it once was. Sport is fashion today. The top is
          oversized in fit and style, may need to size down.
          <Text style={{ color: 'blue', textDecorationLine: 'underline' }}>
            Read more
          </Text>
        </Text>
      </View>
    </View>
  );
};
const FullProduct = ({ navigation }) => {
  //   //manage state
  const [selectColor, setselectColor] = useState('#0000');
  const [selectedSize, setSelectedSize] = useState('L');
  const [rating, setRating] = useState(5);
  const [showtext, setshowtext] = useState(false);
  const [reviewtext, setreviewtext] = useState(false);
  const [similartext, setsimilartext] = useState(false);
  // //colors
  const Colors = ['pink', 'red', 'black'];
  // // size
  const Sizes = ['L', 'M', 'XL'];
  // function handle color and size
  const Selectedcolor = color => {
    setselectColor(color);
  };
  const SelectedSize = size => {
    setSelectedSize(size);
  };
  return (
    <ScrollView>
      <View style={styles.container}>
        {/* flat list */}
        {/* <FlatList
        data={data}
        keyExtractor={item=>item.id.toString()}
        renderItem={({item})=>(
          
        )}
        /> */}
        <View style={styles.productbg}>
          <View style={styles.bgcolor}>
            <Image
              source={require('../Assests/image87.png')}
              style={styles.img}
            />
          </View>
          {/* nav */}

          <TouchableOpacity
            style={[
              styles.leftnav,
              { position: 'absolute', top: -10, marginRight: 300 },
            ]}
            onPress={() => navigation.navigate('Found')}
          >
            <Image source={require('../Assests/lefticoncover.png')} />
          </TouchableOpacity>
          {/* heart btn */}
          <View
            style={{
              position: 'absolute',
              top: -10,
              marginLeft: 300,
              marginRight: 20,
            }}
          >
            <TouchableOpacity style={styles.leftnav}>
              <Image source={require('../Assests/h.png')} />
            </TouchableOpacity>
          </View>
          <View style={styles.circlecontainer}>
            <View style={styles.borderradiusbtn} />
            <TouchableOpacity>
              <View style={styles.radiusbtn} />
            </TouchableOpacity>

            <TouchableOpacity>
              <View style={styles.radiusbtn} />
            </TouchableOpacity>

            <TouchableOpacity>
              <View style={styles.radiusbtn} />
            </TouchableOpacity>
          </View>

          {/*  */}
        </View>
        <View style={styles.bottomheader}>
          <View style={styles.bottomheadercontainer}>
            <Text style={styles.text}>Sportwear Set</Text>
            <Text style={styles.price}>$ 80.00</Text>
          </View>
          <View style={styles.ratingcontainer}>
            <Rating
              type="star"
              ratingCount={5}
              imageSize={20}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ marginBottom: 20 }}
            />
            <Text style={{ marginLeft: 5, marginBottom: 20 }}>(83)</Text>
          </View>
          <View style={styles.sizecontainer}>
            <Text style={{ fontSize: 20, color: '#9e9c9c' }}>Color</Text>
            <Text style={{ fontSize: 20, color: '#afacac' }}>Size</Text>
          </View>
          {/* color + size */}
          <View style={styles.colorsizecontainer}>
            {/* color */}
            <View style={styles.colorcontainer}>
              {Colors.map((color, index) => (
                <TouchableOpacity
                  key={color}
                  onPress={() => Selectedcolor(color)}
                  style={[
                    styles.box1,
                    {
                      backgroundColor: color,
                    },
                    selectColor === color && styles.Activecolor,
                  ]}
                />
              ))}
            </View>
            {/* Size */}
            <View style={styles.sizecontainer1}>
              {Sizes.map((size, index) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => SelectedSize(size)}
                  style={[
                    styles.boxsize,
                    { backgroundColor: size },
                    selectedSize === size && styles.ActiveSize,
                  ]}
                >
                  <Text
                    style={[
                      styles.sizetext,
                      selectedSize === size && styles.ActiveSizeText,
                    ]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          {/* Description */}
          <View style={styles.descriptioncontainer}>
            <Text style={{ fontSize: 20, fontWeight: '500' }}>Description</Text>

            <TouchableOpacity onPress={() => setshowtext(!showtext)}>
              {showtext ? (
                <Image source={require('../Assests/Vector9.png')} />
              ) : (
                <Image source={require('../Assests/rightsidearrow.png')} />
              )}
            </TouchableOpacity>
          </View>
          {showtext ? <Description /> : !showtext}
          {/* Reviews */}
          <View style={styles.descriptioncontainer}>
            <Text style={{ fontSize: 20, fontWeight: '500' }}>Reviews</Text>
            <TouchableOpacity onPress={() => setreviewtext(!reviewtext)}>
              {reviewtext ? (
                <Image source={require('../Assests/Vector9.png')} />
              ) : (
                <Image source={require('../Assests/rightsidearrow.png')} />
              )}
            </TouchableOpacity>
          </View>
          {reviewtext ? <Review /> : !reviewtext}
          {/* Similar product */}
          <View style={[styles.descriptioncontainer]}>
            <Text style={{ fontSize: 25, fontWeight: 'bold' }}>
              Similar Product
            </Text>
            <TouchableOpacity onPress={() => setsimilartext(!similartext)}>
              {similartext ? (
                <Image source={require('../Assests/Vector9.png')} />
              ) : (
                <Image source={require('../Assests/rightsidearrow.png')} />
              )}
            </TouchableOpacity>
          </View>
          {similartext ? <SimilarProduct /> : !similartext}
          <TouchableOpacity onPress={()=>navigation.navigate('YourCart')}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#000',
                marginTop: 10,
                borderTopRightRadius: 20,
                borderTopLeftRadius: 20,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <Image source={require('../Assests/Filled.png')} style={{}} />
                <Text
                  style={{ color: '#fff', fontSize: 20, fontWeight: 'bold' }}
                >
                  Add To Cart
                </Text>
              </View>
              {/* <Text></Text> */}
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default FullProduct;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  sizecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
  },
  ratingcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    marginLeft: 20,
    marginRight: 20,
    borderColor: '#dfd8d8',
    marginBottom: 20,
    marginTop: 10,
  },
  text: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  bottomheadercontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 40,
  },
  bottomheader: {
    flex: 1,
    backgroundColor: '#fff',
    shadowOpacity: 0.5,
    elevation: 10,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },

  bgcolor: {
    height: 200,
    width: 200,
    backgroundColor: '#868181',
    borderRadius: 100,
    alignItems: 'center',
    marginTop: 50,
  },
  productbg: {
    marginTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    marginTop: -90,
  },
  productimgsave: {
    height: 30,
    width: 30,
    backgroundColor: '#fff',
    elevation: 10,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circlecontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
  },
  radiusbtn: {
    backgroundColor: '#353232',
    height: 5,
    width: 5,
    borderRadius: 30,
    margin: 5,
  },
  borderradiusbtn: {
    height: 10,
    width: 10,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    position: 'absolute',
  },
  colorsizecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    marginLeft: 20,
    marginRight: 20,
    borderColor: '#ccc7c7',
  },
  colorcontainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20,
  },
  box1: {
    height: 30,
    width: 30,
    backgroundColor: '#1f1e1e',
    marginLeft: 10,
    borderRadius: 30,
  },
  Activecolor: {
    borderWidth: 3,
    borderColor: '#f5f3f3',
    elevation: 10,
  },
  sizecontainer1: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20,
  },
  boxsize: {
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor: '#ebe7e7',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  ActiveSize: {
    backgroundColor: '#555',
  },
  sizetext: {
    color: '#777676',
    fontWeight: 'bold',
  },
  ActiveSizeText: {
    color: '#fcf1f1',
  },
  descriptioncontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  destext: {
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20,
  },
  textdes: {
    fontSize: 20,
    color: '#918c8c',
  },

  leftnav: {
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 50,
    elevation: 10,
    shadowOpacity: 0.5,
  },
});
