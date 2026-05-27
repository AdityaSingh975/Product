import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native';
import React, { useState } from 'react';
import { Rating } from 'react-native-ratings';
const AllitemsScreens = () => {
  const [rating, setRating] = useState(5);
  const [star, setstar] = useState(true);
  return (
    <View style={styles.container}>
      <ScrollView>
      <View style={styles.row}>
        <View style={styles.box}>
          <View style={styles.allitemcontainer}>
            <Image
              source={require('../../Assests/image78.png')}
              style={styles.img}
            />
          </View>
          <View style={styles.savebtn}>
            <TouchableOpacity onPress={() => setstar(!star)}>
              {star ? (
                <Image source={require('../../Assests/h.png')} />
              ) : (
                <Image source={require('../../Assests/wishlist.png')} />
              )}
            </TouchableOpacity>
          </View>
          <View style={{ marginLeft: 8, marginTop: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Front Tie Mini Dress</Text>
            <Text style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold' }}>
              $ 59.00
            </Text>
          </View>
          <View
            style={{
              marginTop: 5,
              marginLeft: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Rating
              type="star"
              ratingCount={5}
              imageSize={15}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ alignSelf: 'flex-start' }}
            />
            {/* <Text style={{ marginTop: 10 }}>{rating}</Text> */}
            <Text style={{ marginLeft: 8, fontSize: 15 }}>(38)</Text>
          </View>
        </View>

        <View style={styles.box1}>
           <View style={styles.allitemcontainer}>
            <Image
              source={require('../../Assests/second.png')}
              style={styles.img}
            />
          </View>
          <View style={styles.savebtn}>
            <TouchableOpacity onPress={() => setstar(!star)}>
              {star ? (
                <Image source={require('../../Assests/h.png')} />
              ) : (
                <Image source={require('../../Assests/wishlist.png')} />
              )}
            </TouchableOpacity>
          </View>
          <View style={{ marginLeft: 8, marginTop: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Linen Dress</Text>
            <View>
              <Text style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold' }}>
              $ 52.00 
               <Text style={{ textDecorationLine:'line-through'}}>($ 90.00)</Text>
            </Text>
            </View>
          
          </View>
          <View
            style={{
              marginTop: 5,
              marginLeft: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Rating
              type="star"
              ratingCount={5}
              imageSize={15}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ alignSelf: 'flex-start' }}
            />
          
            <Text style={{ marginLeft: 8, fontSize: 15 }}>(238)</Text>
          </View>
        </View>
      </View>

      <View style={styles.row}>
        <View style={styles.box} >
           <View style={styles.allitemcontainer}>
            <Image
              source={require('../../Assests/third.png')}
              style={styles.img}
            />
          </View>
          <View style={styles.savebtn}>
            <TouchableOpacity onPress={() => setstar(!star)}>
              {star ? (
                <Image source={require('../../Assests/h.png')} />
              ) : (
                <Image source={require('../../Assests/wishlist.png')} />
              )}
            </TouchableOpacity>
          </View>
          <View style={{ marginLeft: 8, marginTop: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Ohara Dress</Text>
            <Text style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold' }}>
              $ 99.00
            </Text>
          </View>
          <View
            style={{
              marginTop: 5,
              marginLeft: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Rating
              type="star"
              ratingCount={5}
              imageSize={15}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ alignSelf: 'flex-start' }}
            />
            {/* <Text style={{ marginTop: 10 }}>{rating}</Text> */}
            <Text style={{ marginLeft: 8, fontSize: 15 }}>(138)</Text>
          </View>
        </View>
        <View style={styles.box} >
           <View style={styles.allitemcontainer}>
            <Image
              source={require('../../Assests/fourth.png')}
              style={styles.img}
            />
          </View>
          <View style={styles.savebtn}>
            <TouchableOpacity onPress={() => setstar(!star)}>
              {star ? (
                <Image source={require('../../Assests/h.png')} />
              ) : (
                <Image source={require('../../Assests/wishlist.png')} />
              )}
            </TouchableOpacity>
          </View>
          <View style={{ marginLeft: 8, marginTop: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Front Tie Mini Dress</Text>
            <Text style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold' }}>
              $ 59.00
            </Text>
          </View>
          <View
            style={{
              marginTop: 5,
              marginLeft: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Rating
              type="star"
              ratingCount={5}
              imageSize={15}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ alignSelf: 'flex-start' }}
            />
            {/* <Text style={{ marginTop: 10 }}>{rating}</Text> */}
            <Text style={{ marginLeft: 8, fontSize: 15 }}>(38)</Text>
          </View>
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.box} >
           <View style={styles.allitemcontainer}>
            <Image
              source={require('../../Assests/second.png')}
              style={styles.img}
            />
          </View>
          <View style={styles.savebtn}>
            <TouchableOpacity onPress={() => setstar(!star)}>
              {star ? (
                <Image source={require('../../Assests/h.png')} />
              ) : (
                <Image source={require('../../Assests/wishlist.png')} />
              )}
            </TouchableOpacity>
          </View>
          <View style={{ marginLeft: 8, marginTop: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Ohara Dress</Text>
            <Text style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold' }}>
             $85.00
            </Text>
          </View>
          <View
            style={{
              marginTop: 5,
              marginLeft: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Rating
              type="star"
              ratingCount={5}
              imageSize={15}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ alignSelf: 'flex-start' }}
            />
            {/* <Text style={{ marginTop: 10 }}>{rating}</Text> */}
            <Text style={{ marginLeft: 10, fontSize: 15 }}>(328)</Text>
          </View>
        </View>
        <View style={styles.box} >
           <View style={styles.allitemcontainer}>
            <Image
              source={require('../../Assests/image78.png')}
              style={styles.img}
            />
          </View>
          <View style={styles.savebtn}>
            <TouchableOpacity onPress={() => setstar(!star)}>
              {star ? (
                <Image source={require('../../Assests/h.png')} />
              ) : (
                <Image source={require('../../Assests/wishlist.png')} />
              )}
            </TouchableOpacity>
          </View>
          <View style={{ marginLeft: 8, marginTop: 10 }}>
            <Text style={{ fontWeight: 'bold' }}>Tie Back Mini Dress</Text>
            <Text style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold' }}>
            $ 67.00
            </Text>
          </View>
          <View
            style={{
              marginTop: 5,
              marginLeft: 8,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Rating
              type="star"
              ratingCount={5}
              imageSize={15}
              startingValue={rating}
              onFinishRating={value => setRating(value)}
              style={{ alignSelf: 'flex-start' }}
            />
            {/* <Text style={{ marginTop: 10 }}>{rating}</Text> */}
            <Text style={{ marginLeft: 8, fontSize: 15 }}>(38)</Text>
          </View>
        </View>
      </View>
      </ScrollView>
    </View>
  );
};

export default AllitemsScreens;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  box: {
    flex: 1,
    margin: 10,
    width: 141,
    backgroundColor: '#fffbfb',
    borderRadius: 10,
  },

  box1: {
    flex: 1,
    margin: 10,
    width: 141,
    backgroundColor: '#fffbfb',
    borderRadius: 10,
  },
  allitemcontainer: {
    height: 186,
    width: 141,
    backgroundColor: '#a39999',
    borderRadius: 10,
  },
  img: {
    borderRadius: 10,
  },
  savebtn: {
    height: 30,
    width: 30,
    backgroundColor: '#fdfdfd',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    elevation: 10,
    borderColor: '#fff',
    borderRadius: 50,
    shadowOpacity: 0.5,
    position: 'absolute',
    marginLeft: 105,
    marginTop: 8,
  },
});
