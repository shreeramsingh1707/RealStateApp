import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from '../screens/Home';
import Chats from '../screens/Chats';
import SettingsDrawer from '../screens/SettingsDrawer';
import Buy from '../screens/Buy';
import Sale from '../screens/Sale';
import Rent from '../screens/Rent';
const Drawer = createDrawerNavigator();

export default function DrawerStack() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Home" component={Home} />
      <Drawer.Screen name="Buy" component={Buy} />
      <Drawer.Screen name="Sale" component={Sale} />
      <Drawer.Screen name="Rent" component={Rent} />
      <Drawer.Screen name="Chats" component={Chats} />
      <Drawer.Screen name="SettingsDrawer" component={SettingsDrawer} />
    </Drawer.Navigator>
  );
}
