import React from 'react';
import {View, Text} from 'react-native';
import Header from '../views/component/header';

const Home = () => {
  return (
    <View style={{flex: 1}}>
      
      <Header  />

      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Text>Home All</Text>
      </View>

    </View>
  );
};

export default Home;
