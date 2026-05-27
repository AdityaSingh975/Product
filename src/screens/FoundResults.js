import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
} from 'react-native';
import React, { useState } from 'react';
import data from '../data/product';
// import fullProduct from '../../src/screens/FullProduct';

const FoundResults = ({ navigation }) => {
  // const [heart, setheart] = useState("");
  // const [selected, setselected] = useState();

  // function handle savebtn
  const [likedItems, setLikedItems] = React.useState([]);
  // const [img, setimg] = React.useState([]);

  // const openimg = (id) =>{
  //   if(img.includes(id)){
  //     setimg(img.filter(itemId => itemId !==id));
  //   }
  // }

  const toggleHeart = id => {

    if (likedItems.includes(id)) {
      setLikedItems(likedItems.filter(itemId => itemId !== id));
    } else {
      setLikedItems([...likedItems, id]);
    }

  };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={() => navigation.navigate('Search1')}>
          <Image
            source={require('../Assests/lefticoncover.png')}
            style={styles.img}
          />
        </TouchableOpacity>
        <Text style={styles.dresses}>Dresses</Text>
      </View>
      {/* found result */}

      <View style={styles.found1}>
        <Text style={styles.textfound}>Found {'\n'}152 Results</Text>
        <TouchableOpacity style={styles.filterbtn}>
          <View style={styles.filter}>
            <Text style={styles.filterbtntext}>Filter</Text>
            <Image source={require('../Assests/Vector10.png')} />
          </View>
        </TouchableOpacity>
      </View>
      {/* data found now in flatlist  */}
      <View style={{ paddingBottom: 300 }}>
        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity
                onPress={() => navigation.navigate('FullProduct')}
              >
                <Image source={item.image} style={{ borderRadius: 10 }} />
              </TouchableOpacity>
              <Text style={styles.name}>{item.name}</Text>
              <View style={styles.pricebox}>
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.discount}>{item.discount}</Text>
              </View>
              <View style={styles.ratingno}>
                <Text>{item.rating}</Text>
                <Text>{item.number}</Text>
              </View>
              <View style={styles.heart}>
                <TouchableOpacity onPress={() => toggleHeart(item.id)}>
                  <Image
                    source={
                      likedItems.includes(item.id)
                        ? item.heartsave // unselected (gray)
                        : item.heart // selected (red)
                    }
                    style={{ width: 15, height: 15 }}
                  />
                  {/* {
                heart.includes(item.id) ? <Image source={item.heart}/> : <Image source={item.heartsave}/>
              } */}
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default FoundResults;

const styles = StyleSheet.create({
  dresses: {
    marginLeft: 10,
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
  },
  img: {
    marginLeft: 15,
    borderRadius: 30,
    borderColor: '#fff',
    elevation: 10,
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 20,
  },
  found1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: 15,
    marginRight: 15,
    marginTop: 30,
    alignItems: 'center',
  },
  textfound: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  filter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  filterbtn: {
    height: 40,
    width: 90,
    borderWidth: 1,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowOpacity: '0.5',
    backgroundColor: '#fff',
    borderColor: '#d4d3d3',
  },
  filterbtntext: {
    fontSize: 15,
  },
  boxheder: {
    marginLeft: 10,
    marginRight: -10,
  },
  boxheder1: {
    position: 'absolute',
    marginLeft: 180,
  },
  boximg: {
    height: 236,
    width: 150,
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    borderRadius: 10,
  },
  title: {
    marginLeft: 13,
    marginTop: 5,
    color: '#727171',
    fontWeight: 'bold',
  },
  price: {
    marginLeft: 13,
    marginTop: 5,
    color: 'black',
    fontWeight: 'bold',
  },
  card: {
    margin: 'auto',
    padding: 10,
  },
  name: {
    marginTop: 5,
  },
  price: {
    marginTop: 5,
  },
  discount: {
    textDecorationLine: 'line-through',
    marginTop: 5,
  },
  pricebox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heart: {
    position: 'absolute',
    marginLeft: 110,
    marginTop: 20,
    backgroundColor: '#fff',
    height: 30,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 40,
    elevation: 10,
  },
  ratingno: {
    flexDirection: 'row',
    gap: 10,
  },
});
