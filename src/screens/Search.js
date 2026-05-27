import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';

const Search = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const handleSearch = () => {
    if (!query.trim()) return;
    navigation.navigate('Found', {
      searchQuery: query,
    });
  };
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate('SearchScreen')}>
        <Image
          source={require('../Assests/lefticoncover.png')}
          style={{
            marginTop: 35,
            marginLeft: 20,
            borderRadius: 30,
            borderColor: '#fff',
            elevation: 10,
            backgroundColor: '#fff',
            padding: 15,
          }}
        />
      </TouchableOpacity>
      <ScrollView horizontal={false}>
        <View style={styles.searchcontainer}>
          <View style={styles.searchheader}>
            <TouchableOpacity onPress={handleSearch}>
              <Image
                source={require('../Assests/search.png')}
                style={styles.searchimg}
              />
            </TouchableOpacity>
            <TextInput
              placeholder="Search"
              placeholderTextColor={'black'}
              style={styles.inputtext}
              value={query}
              onChangeText={setQuery}
              returnKeyType="search" // shows "Search" on keyboard
              onSubmitEditing={handleSearch} // 👈 trigger on keyboard submit
            />
          </View>
          <View style={styles.sidebar}>
            <Image source={require('../Assests/Filter_big.png')} />
          </View>
        </View>

        {/* //Recent Searches  */}

        <View style={styles.recentsearchcontainer}>
          <View style={styles.searchcontainer2}>
            <Text style={styles.recenttext}>Recent Searches </Text>
            <Image
              source={require('../Assests/Trash.png')}
              style={styles.recentsearch}
            />
          </View>
          <View style={styles.imgcontiner}>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.recenttext2}>
                Sunglasses
                <View>
                  <Image
                    source={require('../Assests/Close.png')}
                    style={styles.imgtext}
                  />
                </View>
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.recenttext2}>
                Sweater
                <View>
                  <Image
                    source={require('../Assests/Close.png')}
                    style={styles.imgtext}
                  />
                </View>
              </Text>
            </View>
          </View>
          <View style={styles.imgcontiner2}>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.recenttext2}>
                Hoodie
                <View>
                  <Image
                    source={require('../Assests/Close.png')}
                    style={styles.imgtext}
                  />
                </View>
              </Text>
            </View>
          </View>
        </View>

        {/* Popular this week */}
        <View style={styles.weekcontainer}>
          <Text style={styles.weektext}>Popular this week</Text>
          <Text style={styles.weekshow}>Show all</Text>
        </View>

        {/* box */}

        <View style={styles.boxcontainer}>
          <View style={styles.boxheder}>
            <Image
              source={require('../Assests/Maskgroup1.png')}
              style={styles.boximg}
            />
            <Text style={styles.title}>Lihua Tunic White</Text>
            <Text style={styles.price}>$ 53.00</Text>
          </View>

          <View style={styles.boxheder1}>
            <Image
              source={require('../Assests/Mask2.png')}
              style={styles.boximg}
            />
            <Text style={styles.title}>Lihua Tunic White</Text>
            <Text style={styles.price}>$ 53.00</Text>
          </View>
        </View>
        <View style={styles.boxcontainer}>
          <View style={styles.boxheder}>
            <Image
              source={require('../Assests/Maskgroup1.png')}
              style={styles.boximg}
            />
            <Text style={styles.title}>Lihua Tunic White</Text>
            <Text style={styles.price}>$ 53.00</Text>
          </View>

          <View style={styles.boxheder1}>
            <Image
              source={require('../Assests/Mask2.png')}
              style={styles.boximg}
            />
            <Text style={styles.title}>Lihua Tunic White</Text>
            <Text style={styles.price}>$ 53.00</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchcontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    alignItems: 'center',
    padding: 10,
  },
  searchcontainer1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    alignItems: 'center',
    padding: 10,
  },
  searchcontainer2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    alignItems: 'center',
    padding: 10,
  },
  searchcontainertext: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    alignItems: 'center',
    padding: 10,
  },
  searchheader: {
    flexDirection: 'row',
    alignItems: 'center',
    shadowOpacity: 0.5,
    elevation: 10,
    backgroundColor: '#ffff',
    height: 45,
    width: 250,
    borderRadius: 30,
  },
  searchimg: {
    marginLeft: 20,
    height: 30,
  },
  inputtext: {
    marginLeft: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  sidebar: {
    shadowOpacity: 0.5,
    elevation: 10,
    backgroundColor: '#ffff',
    height: 45,
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    marginLeft: 10,
  },
  recenttext: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#929090',
  },
  recenttext2: {
    marginTop: 20,
    fontSize: 15,
    fontWeight: '500',
    color: '#0c0c0c',
    margin: 50,
  },
  imgcontiner: {
    flexDirection: 'row',
  },
  imgcontiner2: {
    flexDirection: 'row',
    marginTop: -40,
  },
  imgtext: {
    marginLeft: 10,
    marginTop: 4,
  },
  weekcontainer: {
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 20,
    marginRight: 20,
  },
  weektext: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  weekshow: {
    color: '#9e9b9b',
    fontWeight: '500',
  },
  boxcontainer: {
    // flexDirection:"row",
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
});
