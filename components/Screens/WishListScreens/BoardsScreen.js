import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';

const BoardsScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView>
      <View style={styles.row}>
        <View style={styles.box1}>
          <Image
            source={require('../../Assests/box1img.png')}
            style={styles.boximg}
          />
        </View>
        <View style={styles.box2}>
          <Image source={require('../../Assests/box2img.png')} />
        </View>
        <View style={styles.box3}>
          <View style={styles.innerbox}>
            <Image source={require('../../Assests/box3img.png')} />
          </View>
          <View style={styles.mininnerbox}>
            <Image source={require('../../Assests/box4img.png')} />
          </View>
        </View>
        <View style={styles.box4}>
          <View style={styles.innerbox1}>
            <Image
              source={require('../../Assests/box5img.png')}
              style={styles.boximgradius}
            />
          </View>
          <View style={styles.mininnerbox2}>
            <Image
              source={require('../../Assests/box6img.png')}
              style={styles.boximg2}
            />
          </View>
        </View>
      </View>
      <View style={styles.outsidetext}>
        <Text style={styles.outertext}>Going out outfits</Text>
        <TouchableOpacity>
          <Image source={require('../../Assests/rightsidearrow.png')} />
        </TouchableOpacity>
      </View>
      <View style={styles.outermintext}>
        <Text style={{ marginLeft: -10 }}>36 items</Text>
      </View>
      <View style={styles.row}>
        <View style={styles.box1}>
          <Image
            source={require('../../Assests/containerimg/Image1.png')}
            style={styles.boximg}
          />
        </View>
        <View style={styles.box2}>
          <Image source={require('../../Assests/containerimg/Image2.png')} />
        </View>
        <View style={styles.box3}>
          <View style={styles.innerbox}>
            <Image source={require('../../Assests/containerimg/Image3.png')} />
          </View>
          <View style={styles.mininnerbox}>
            <Image source={require('../../Assests/containerimg/Image4.png')} />
          </View>
        </View>
        <View style={styles.box4}>
          <View style={styles.innerbox1}>
            <Image
              source={require('../../Assests/containerimg/Image5.png')}
              style={styles.boximgradius}
            />
          </View>
          <View style={styles.mininnerbox2}>
            <Image
              source={require('../../Assests/containerimg/Image6.png')}
              style={styles.boximg2}
            />
          </View>
        </View>
      </View>
      <View style={styles.outsidetext}>
        <Text style={styles.outertext}>Office Fashion</Text>
        <TouchableOpacity>
          <Image source={require('../../Assests/rightsidearrow.png')} />
        </TouchableOpacity>
      </View>
      <View style={styles.outermintext}>
        <Text style={{ marginLeft: -10 }}>30t items</Text>
      </View>
      <View style={styles.row}>
        <View style={styles.box1}>
          <Image
            source={require('../../Assests/container2img/Image1.png')}
            style={styles.boximg}
          />
        </View>
        <View style={styles.box2}>
          <Image source={require('../../Assests/container2img/Image2.png')} />
        </View>
        <View style={styles.box3}>
          <View style={styles.innerbox}>
            <Image source={require('../../Assests/container2img/Image3.png')} />
          </View>
          <View style={styles.mininnerbox}>
            <Image source={require('../../Assests/container2img/Image4.png')} />
          </View>
        </View>
        <View style={styles.box4}>
          <View style={styles.innerbox1}>
            <Image
              source={require('../../Assests/container2img/Image5.png')}
              style={styles.boximgradius}
            />
          </View>
          <View style={styles.mininnerbox2}>
            <Image
              source={require('../../Assests/box6img.png')}
              style={styles.boximg2}
            />
          </View>
        </View>
      </View>
      <View style={styles.outsidetext}>
        <Text style={styles.outertext}>Going out outfits</Text>
        <TouchableOpacity>
          <Image source={require('../../Assests/rightsidearrow.png')} />
        </TouchableOpacity>
      </View>
      <View style={styles.outermintext}>
        <Text style={{ marginLeft: -10 }}>20t items</Text>
      </View>
      </ScrollView>
    </View>
  );
};

export default BoardsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  row: {
    height: 148,
    width: 'auto',
    flexDirection: 'row',
    marginLeft: 10,
    marginRight: 10,
    // backgroundColor:"#413f3f",
    borderRadius: 10,
    marginTop: 20,
  },
  box1: {
    flex: 4,
    margin: 2,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  box2: {
    flex: 4,
    margin: 2,
  },
  box3: {
    flex: 2,
    margin: 2,
  },
  box4: {
    flex: 2,
    margin: 2,
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
  },
  innerbox: {
    height: 88,
    width: 54,
  },
  mininnerbox: {
    height: 57,
    width: 54,
    marginTop: 2,
  },
  innerbox1: {
    height: 59,
    width: 54,
  },
  mininnerbox2: {
    height: 85,
    width: 54,
    marginTop: 2,
  },
  boximg: {
    flex: 4,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
    width: 107,
  },
  boximgradius: {
    borderTopRightRadius: 10,
  },
  boximg2: {
    borderBottomRightRadius: 10,
  },
  outsidetext: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginLeft: 20,
    marginRight: 20,
  },
  outertext: {
    fontSize: 30,
    fontWeight: 'bold',
  },
  outermintext: {
    marginLeft: 20,
    borderBottomWidth: 1,
    padding: 10,
    marginRight: 20,
    borderColor: '#e7e7e7',
  },
});
