import React, {useState, UseEffect, useCallback, useMemo} from 'react';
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
  ActivityIndicator, RefreshControl
} from 'react-native';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width-30)/2;

const Screen_02 =() => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(flase);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  
  const fetchMedicines = useCallback(async ()=>{
    try {
      setError(null)
      const response = await fetch('https://68cd4c89da4697a7f3057cca.mockapi.io/API');
      if (!response.ok){
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setMedicines(data);
    } catch (error) {
      console.error('Fetch error', error);
      setError(error.message);

    } finally{
      setLoading(flase);
      setRefreshing(false);
    }
      }, 
    []);
    UseEffect (() => {
      fetchMedicines();
    }, [fetchMedicines]);

const handleRefresh = useCallback(() =>{
  setRefreshing(true);
  fetchMedicines();
}, [fetchMedicines]);

const renderItem = useCallback(({item})=> (
  <MedicineCard item ={item} />
), 
[]);
      
  
  }