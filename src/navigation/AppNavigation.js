import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import MainStack from './MainStack';
import Login from '../screens/Login';

export default function AppNavigation() {
//   const token = useSelector(state => state.auth.token);

  return (
    <NavigationContainer>
      {/* {token ? <MainStack /> : <Login />} */}
      <MainStack />
    </NavigationContainer>
  );
}
