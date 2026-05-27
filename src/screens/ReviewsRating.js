import { StyleSheet, Text, View,Image } from 'react-native'
import React, { useState } from 'react'
import {Rating} from 'react-native-ratings';
import Slider from '@react-native-community/slider';
const ReviewsRating = () => {
     const [rating, setRating] = useState(5)
      const [value, setValue] = useState(0);
        const [value2, setValue2] = useState(0);
        const [value3, setValue3] = useState(0);
        const [value4, setValue4] = useState(0);
        const [value5, setValue5] = useState(0);
  return (
    <View style={{flex:1}}>
         <View
                    style={{
                      marginTop: 20,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginLeft: 20,
                      marginRight: 20,
                    }}
                  >
                    <View
                      style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}
                    >
                      <Text style={{ fontSize: 30, fontWeight: 'bold' }}>4.9</Text>
                      <Text style={{ fontSize: 15, color: '#a19d9d' }}>out of 5</Text>
                    </View>
                    <View>
                      <Rating
                        type="star"
                        ratingCount={5}
                        imageSize={10}
                        startingValue={rating}
                        onFinishRating={value => setRating(value)}
                      />
                      <Text style={{ marginTop: 5 }}>83 ratings</Text>
                    </View>
                  </View>
        
                  
                  <View style={styles.ratingcontainer1}>
                    <Text style={{ margin: 5 }}>5</Text>
                    <Rating
                      type="star"
                      ratingCount={1}
                      imageSize={10}
                      startingValue={rating}
                      onFinishRating={value => setRating(value)}
                    />
                    <Slider
                      style={{
                        width: '90%',
                        height: 40,
                        transform: [{ scaleY: 2 }], // increases thickness
                      }}
                      minimumValue={0}
                      maximumValue={100}
                      step={1}
                      value={value}
                      minimumTrackTintColor="green"
                      maximumTrackTintColor="#ccc"
                      thumbTintColor="green"
                      thumbTintColor="transparent" // hide circle
                      onValueChange={val => setValue(val)}
                    />
                    <Text>{value} %</Text>
                  </View>
                  {/* second */}
                  <View style={styles.ratingcontainer1}>
                    <Text style={{ margin: 5 }}>4</Text>
                    <Rating
                      type="star"
                      ratingCount={1}
                      imageSize={10}
                      startingValue={rating}
                      onFinishRating={value2 => setRating(value2)}
                    />
                    <Slider
                      style={{
                        width: '90%',
                        height: 40,
                        transform: [{ scaleY: 2 }], // increases thickness
                      }}
                      minimumValue={0}
                      maximumValue={100}
                      step={1}
                      value={value2}
                      minimumTrackTintColor="green"
                      maximumTrackTintColor="#ccc"
                      thumbTintColor="green"
                      thumbTintColor="transparent" // hide circle
                      onValueChange={val => setValue2(val)}
                    />
                    <Text>{value2} %</Text>
                  </View>
                  {/* 3 */}
                  <View style={styles.ratingcontainer1}>
                    <Text style={{ margin: 5 }}>3</Text>
                    <Rating
                      type="star"
                      ratingCount={1}
                      imageSize={10}
                      startingValue={rating}
                      onFinishRating={value3 => setRating(value3)}
                    />
                    <Slider
                      style={{
                        width: '90%',
                        height: 40,
                        transform: [{ scaleY: 2 }], // increases thickness
                      }}
                      minimumValue={0}
                      maximumValue={100}
                      step={1}
                      value={value3}
                      minimumTrackTintColor="green"
                      maximumTrackTintColor="#ccc"
                      thumbTintColor="green"
                      thumbTintColor="transparent" // hide circle
                      onValueChange={val => setValue3(val)}
                    />
                    <Text>{value3} %</Text>
                  </View>
                  {/* 4 */}
                  <View style={styles.ratingcontainer1}>
                    <Text style={{ margin: 5 }}>2</Text>
                    <Rating
                      type="star"
                      ratingCount={1}
                      imageSize={10}
                      startingValue={rating}
                      onFinishRating={value4 => setRating(value4)}
                    />
                    <Slider
                      style={{
                        width: '90%',
                        height: 40,
                        transform: [{ scaleY: 2 }], // increases thickness
                      }}
                      minimumValue={0}
                      maximumValue={100}
                      step={1}
                      value={value4}
                      minimumTrackTintColor="green"
                      maximumTrackTintColor="#ccc"
                      thumbTintColor="green"
                      thumbTintColor="transparent" // hide circle
                      onValueChange={val => setValue4(val)}
                    />
                    <Text>{value4} %</Text>
                  </View>
                  {/* 5 */}
                  <View style={styles.ratingcontainer1}>
                    <Text style={{ margin: 5 }}>1</Text>
                    <Rating
                      type="star"
                      ratingCount={1}
                      imageSize={10}
                      startingValue={rating}
                      onFinishRating={value5 => setRating(value5)}
                    />
                    <Slider
                      style={{
                        width: '90%',
                        height: 40,
                        transform: [{ scaleY: 2 }], // increases thickness
                      }}
                      minimumValue={0}
                      maximumValue={100}
                      step={1}
                      value={value5}
                      minimumTrackTintColor="green"
                      maximumTrackTintColor="#ccc"
                      thumbTintColor="green"
                      thumbTintColor="transparent" // hide circle
                      onValueChange={val => setValue5(val)}
                    />
                    <Text>{value5} %</Text>
                  </View>
                  {/* reviews */}
                  <View style={styles.descriptioncontainer}>
                    <Text style={{ color: '#b1adad' }}>47 Reviews</Text>
                    <Text style={{ fontSize: 15, color: '#a8a4a4' }}>
                      WRITE A REVIEW
                      <Image source={require('../Assests/ButtonCopy2.png')} />
                    </Text>
                  </View>
                  {/* profile + comments */}
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginLeft: 20,
                      marginRight: 20,
                      marginTop: 40,
                      marginBottom: 20,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        // marginTop:40,
                        alignItems: 'center',
                        gap: 20,
                      }}
                    >
                      <View
                        style={{
                          marginBottom: -15,
                          alignItems: 'center',
                        }}
                      >
                        <Image
                          source={require('../Assests/image87.png')}
                          style={{
                            borderRadius: 40,
                            height: 40,
                            width: 40,
                            borderWidth: 1,
                            borderColor: '#bdbdbd',
                          }}
                        />
                      </View>
                      <Text>Jennifer Rose</Text>
                      <Rating
                        type="star"
                        ratingCount={5}
                        imageSize={10}
                        startingValue={rating}
                        onFinishRating={value5 => setRating(value5)}
                        style={{
                          top: 20,
                          marginLeft: -90,
                        }}
                      />
                    </View>
                    <Text>9m ago</Text>
                  </View>
                  <Text
                    style={{
                      marginLeft: 20,
                      color: '#636161',
                      marginTop: 10,
                    }}
                  >
                    I love it. Awesome customer service!! Helped me out with adding an
                    additional item to my order. Thanks again!
                  </Text>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginLeft: 20,
                      marginRight: 20,
                      marginTop: 40,
                      marginBottom: 20,
                    }}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        // marginTop:40,
                        alignItems: 'center',
                        gap: 20,
                      }}
                    >
                      <View
                        style={{
                          borderRadius: 30,
                          marginBottom: -15,
                        }}
                      >
                        <Image
                          source={require('../Assests/image78.png')}
                          style={{
                            borderRadius: 40,
                            height: 40,
                            width: 40,
                            borderWidth: 1,
                            borderColor: '#bdbdbd',
                          }}
                        />
                      </View>
                      <Text>Kelly Rihana</Text>
                      <Rating
                        type="star"
                        ratingCount={5}
                        imageSize={10}
                        startingValue={rating}
                        onFinishRating={value5 => setRating(value5)}
                        style={{
                          top: 20,
                          marginLeft: -85,
                        }}
                      />
                    </View>
                    <Text>30m ago</Text>
                  </View>
                  <Text
                    style={{
                      marginLeft: 20,
                      color: '#636161',
                      marginTop: 10,
                    }}
                  >
                    I'm very happy with order, It was delivered on and good quality.
                    Recommended!
                  </Text>
        
                  
    </View>
  )
}

export default ReviewsRating

const styles = StyleSheet.create({

  descriptioncontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  ratingcontainer1: {
    flexDirection: 'row',
    marginLeft: 20,
    marginRight: 40,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
})