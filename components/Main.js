import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StatusBar, StyleSheet, View, Text, Button } from 'react-native';
import { getToken } from '../redux/reducers/tokenSlice'
import MainStacks from './MainStacks'
import LinkingConfiguration from '../navigation/LinkingConfiguration';

const Stack = createStackNavigator();
import Login from './Login/Login';
import Registration from './Login/Registration';
import { useDispatch, useSelector } from 'react-redux';

function Main() {
  const [isLoading, setLoading] = useState(false);

  const dispatch = useDispatch()
  const token = useSelector((state) => state.tokenSlice.token)

  useEffect(() => {
    setLoading(true)
    dispatch(getToken())
      .finally(() => setLoading(false))
  }, []);

  return isLoading ? <ActivityIndicator /> :
    !token ? (
      <View style={styles.container}>
        {Platform.OS === 'ios' && <StatusBar barStyle="dark-content" />}
        <NavigationContainer linking={LinkingConfiguration}>
          <Stack.Navigator>
            <Stack.Screen name="Root" component={Login} />
            <Stack.Screen name="Registration" component={Registration} />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    ) : (
      <MainStacks />
    );
}
export default Main

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  logoutBtn: {
    marginRight: 10
  }
});
