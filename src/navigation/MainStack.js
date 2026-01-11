import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DrawerStack from './DrawerStack';

import Chats from '../screens/Chats';
import HelpSupport from '../screens/HelpSupport';
import SettingsDrawer from '../screens/SettingsDrawer';

const Stack = createStackNavigator();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* Drawer must be first */}
      <Stack.Screen name="Drawer" component={DrawerStack} />

      {/* These screens will open OVER the drawer */}
      <Stack.Screen name="Chats" component={Chats} />
      <Stack.Screen name="HelpSupport" component={HelpSupport} />
      <Stack.Screen name="SettingsDrawer" component={SettingsDrawer} />

    </Stack.Navigator>
  );
}
