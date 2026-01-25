import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DrawerStack from './DrawerStack';

import Chats from '../screens/Chats';
import HelpSupport from '../screens/HelpSupport';
import SettingsDrawer from '../screens/SettingsDrawer';
import Buy from '../screens/Buy';
import Sale from '../screens/Sale'
import Rent from '../screens/Rent'
const Stack = createStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* Drawer must be first */}
      <Stack.Screen name="Drawer" component={DrawerStack} />

      {/* These screens will open OVER the drawer */}
      <Stack.Screen name="Buy" component={Buy} />
      <Stack.Screen name="Sale" component={Sale} />
      <Stack.Screen name="Rent" component={Rent} />
      <Stack.Screen name="Chats" component={Chats} />
      <Stack.Screen name="HelpSupport" component={HelpSupport} />
      <Stack.Screen name="SettingsDrawer" component={SettingsDrawer} />

    </Stack.Navigator>
  );
}
