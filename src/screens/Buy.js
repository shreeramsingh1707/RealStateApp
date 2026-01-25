import React from 'react';
import { View, Text } from 'react-native';
import Header from '../views/component/header';
import PropertyCard from '../views/component/customComponents/PropertyCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';

const Buy = () => {
  return (
     <SafeAreaView style={{ flex: 1 }}>
      {/* <View > */}
      <Header title={'Buy'}/>
      <ScrollView>
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
        >
          {/* <Text>Home All</Text> */}
          <PropertyCard
            image={require('../assets/images/buy.jpg')}
            tag="Apartment"
            status="For Buy"
            area="1060.78 sq.ft."
            price="AED 1,813,000"
            title="2 BHK with Pool Aqua-Flora Premium by-Vincitore"
            location="Dubai Science Park"
            bedrooms={2}
            bathrooms={2}
            parking={1}
            owner="SGM Prime"
            date="December 08, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
          <PropertyCard
            image={require('../assets/images/buy.jpg')}
            tag="Apartment"
            status="For Buy"
            area="1,320.09 sq.ft."
            price="AED2,331,000"
            title="2 BHK With Multi-utility room & Private pool by Aqua Dimore Premium"
            location="Al barsha"
            bedrooms={2}
            bathrooms={3}
            parking={1}
            owner="SGM Prime"
            date="December 10, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
          <PropertyCard
            image={require('../assets/images/buy.jpg')}
            tag="Apartment"
            status="For Buy"
            area="806.22 sq.ft."
            price="AED1,632,000"
            title="1.5 BHK WITH POOL AQUA-FLORA PREMIUM BY-VINCITORE"
            location="Dubai Science Park"
            bedrooms={1.5}
            bathrooms={2}
            parking={1}
            owner="SGM Prime"
            date="December 06, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
          <PropertyCard
            image={require('../assets/images/apartment.jpeg')}
            tag="Apartment"
            status="For Buy"
            area="1060.78 sq.ft."
            price="AED 1,813,000"
            title="4 BHK VERDANA"
            location="Dubai investment park"
            bedrooms={4}
            bathrooms={4}
            parking={1}
            owner="SGM Prime"
            date="December 9, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
        </View>
      </ScrollView>
      {/* </View> */}
    </SafeAreaView>
  )
}

export default Buy

// const styles = StyleSheet.create({})