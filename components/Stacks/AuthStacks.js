import React from 'react'
import { Platform, StatusBar, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { styles } from './stacksStyles'
import LinkingConfiguration from '../../navigation/LinkingConfiguration';
import Login from '../AuthComponents/Login';
import Registration from '../AuthComponents/Registration';

const Stack = createStackNavigator();

const AuthStacks = () => {

  return (
    <View style={styles.container}>
      {Platform.OS === 'ios' && <StatusBar barStyle="dark-content" />}
      <NavigationContainer linking={LinkingConfiguration}>
        <Stack.Navigator>
          <Stack.Screen name="Root" component={Login} />
          <Stack.Screen name="Registration" component={Registration} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  )
}

export default AuthStacks