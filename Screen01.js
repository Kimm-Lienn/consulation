import {
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';

const medicines = [
  {
    id: '1',
    name: 'Amoxicillin',
    price: '$199.99',
    star: '4.9',
    description:
      'Used to treat infections such as respiratory tract infections, ear infections..',
    image: require('./assets/anh04.png'),
  },
  {
    id: '2',
    name: 'Paracetamol',
    price: '$199.99',
    star: '4.9',
    description:
      'Used to alleviate mild to moderate pain such as headaches, toothaches..',
    image: require('./assets/anh05.png'),
  },
  {
    id: '3',
    name: 'Ibuprotein',
    price: '$199.99',
    star: '4.9',
    description:
      'Used to treat infections such as respiratory tract infections, ear infections..',
    image: require('./assets/anh06.png'),
  },
  {
    id: '4',
    name: 'Antifungal',
    price: '$199.99',
    star: '4.9',
    description:
      'Used to alleviate mild to moderate pain such as headaches, toothaches...',
    image: require('./assets/anh07.png'),
  },
  {
    id: '5',
    name: 'Antifungal',
    price: '$199.99',
    star: '4.9',
    description:
      'Used to alleviate mild to moderate pain such as headaches, toothaches...',
    image: require('./assets/anh07.png'),
  },
  {
    id: '6',
    name: 'Antifungal',
    price: '$199.99',
    star: '4.9',
    description:
      'Used to alleviate mild to moderate pain such as headaches, toothaches...',
    image: require('./assets/anh07.png'),
  },
];

const Screen_01 = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}> {item.name}</Text>

      <View style={styles.priceStarContainer}>
        <Text style={styles.price}> {item.price} </Text>
        <Text style={styles.star}> ⭐ {item.star} </Text>
      </View>

      <Text style={styles.description}> {item.description}</Text>
      <TouchableOpacity>
        <Text style={styles.readMore}> readMore </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <View style={styles.header}>
            <View
              style={[
                styles.searchBox,
                searchFocused && styles.inputContainerFocused,
              ]}>
              
              <TextInput
                style={styles.searchInput}
                placeholder="Search here.."
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChangeText={setSearchQuery}
              />
            </View>
            <View style={styles.logoBackground}>
              <Image
                source={require('./assets/logoicon.png')}
                style={styles.logoicon}
              />
            </View>
          </View>
        </View>
      
        <View style={styles.bannerContainer}>
       <Image source={require('./assets/header.png')} style={styles.banner} />
        </View>
        <View style={styles.titleSection}>
          <View style={styles.subtitleContainer}>
            <Text style={styles.greeting}> Hello, User! </Text>
            <Text style={styles.subtitle}> We have some addition suggestions for you
            </Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.seeAll}> See All </Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={{ flex: 1 }}>
          <FlatList
            data={medicines}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            numColumns={3}
            contenContainerStyle={styles.flatListContent}
          />
        </ScrollView>
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('./assets/icon1.png')}
              style={styles.navicon}
            />
            <Text style={styles.navLabel}> Home </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('./assets/icon2.png')}
              style={styles.navicon}
            />
            <Text style={styles.navLabe}> Explore </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('./assets/icon3.png')}
              style={styles.navicon}
            />
            <Text style={styles.navLabe}> My Cart </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('./assets/icon4.png')}
              style={styles.navicon}
            />
            <Text style={styles.navLabe}> Hospital </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('./assets/icon5.png')}
              style={styles.navicon}
            />
            <Text style={styles.navLabe}> Support </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Image
              source={require('./assets/icon6.png')}
              style={styles.navicon}
            />
            <Text style={styles.navLabe}> Profile </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer:{
  padding:'20',
  },
 banner:{
   width:'100%',
   height:170,
   resizeMode:'contain',
 },
  header:{ 
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    gap: 15, 
  },
   logoBackground:{
     width:30,
     height:30,
     borderRadius:25,
    
   },
   logoicon:{
     width:30,
     height:30
   },
   subtitleContainer:{
     flex:1,
     marginRight:10,
   },
  greeting:{
    color:'#1a73e8',
    fontWeight:'bold',
    fontSize:20,
  },
  subtitle:{
    fontSize:14,
    color:'#555'
  },
  seeAll:{
    color:'#1a73e8',
    fontSize:16
  },

 card:{
   flex:1,
   margin:5,
   padding:10,
   borderRadius:6,
   alignItems:'center',
  backgroundColor:'#f5f5f5'
 },
priceStarContainer:{
  flexDirection: 'row',
  justifyContent:'space-between',
  width:'100%',
  paddingHorizontal:5,
  marginTop:5
},
name:{
fontWeight:'bold',
fontSize:15
},
price:{
fontSize:14,
color:'#1a73e8'
},
star:{
fontSize:14,
color:'#1a73e8'
},
description:{
fontSize:13,
color:'#888',
marginVertical:6
},
readMore:{
fontWeight:'bold',
color:'#1a73e8'
},
searchBox:{
     flex:1,
     flexDirection:'row',
     borderWidth:1,
     borderColor:'#ccc',
     alignItems:'center',
     borderRadius:5,
    marginLeft:10,
    padding:10,
    marginRight:20,
   },
titleSection:{
  flexDirection:'row',
  justifyContent:'space-between',
  marginVertical:14,
  alignItems:'center',
  marginRight:10

},
   bottomNav:{
     flexDirection:'row',
     justifyContent:'space-between',
     paddingVertical:10,
   },
   navItem:{
     flex:1,
     alignItems:'center',
   },
  navicon:{
    width:30,
    height:30
  }
});
export default Screen_01;