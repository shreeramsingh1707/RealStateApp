import React from 'react';
import { View, Text, } from 'react-native';
import Header from '../views/component/header';
import PropertyCard from '../views/component/customComponents/PropertyCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';

const Sale = () => {
    return(
  <SafeAreaView style={{ flex: 1 }}>
      {/* <View > */}
      <Header title={'Sale'}/>
      <ScrollView>
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center', }}
        >
          {/* <Text>Home All</Text> */}
          <PropertyCard
            image={require('../assets/images/sale.jpg')}
            tag="Apartment"
            status="For Sale"
            area="1060.78 sq.ft."
            price="AED 1,813,000"
            title="Barari Heights 4BHK Duplex Apartment"
            location="Majan"
            bedrooms={4}
            bathrooms={5}
            parking={1}
            owner="Ahmed"
            date=" May 31, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
          <PropertyCard
            image={require('../assets/images/sale.jpg')}
            tag="Apartment"
            status="For Sale"
            area="1,320.09 sq.ft."
            price="AED2,331,000"
            title="Barari Heights 3BHK Apartment"
            location="Al barsha"
            bedrooms={3}
            bathrooms={3}
            parking={1}
            owner="Ahmed"
            date="May 31, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
          <PropertyCard
            image={require('../assets/images/sale.jpg')}
            tag="Apartment"
            status="For Sale"
            area="806.22 sq.ft."
            price="AED1,632,000"
            title="Barari Heights 2BHK Duplex Apartment"
            location="Dubai Science Park"
            bedrooms={2}
            bathrooms={3}
            parking={1}
            owner="Ahmed"
            date="May 31, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
          <PropertyCard
            image={require('../assets/images/sale.jpg')}
            tag="Apartment"
            status="For Sale"
            area="1060.78 sq.ft."
            price="AED 1,813,000"
            title="Barari Heights Studio Apartment"
            location="Majan"
            bedrooms={1}
            bathrooms={1}
            parking={1}
            owner="Ahmed"
            date="December 9, 2025"
            onLikePress={() => console.log('Liked')}
            onSharePress={() => console.log('Shared')}
          />
        </View>
      </ScrollView>
      {/* </View> */}
    </SafeAreaView>
    );
}

export default Sale

// const styles = StyleSheet.create({})