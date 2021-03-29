import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StatusBar, StyleSheet, View, Text, Button } from 'react-native';
import { getToken, logout } from '../redux/reducers/tokenSlice'
import useCachedResources from '../hooks/useCachedResources';
import BottomTabNavigator from '../navigation/BottomTabNavigator';
import LinkingConfiguration from '../navigation/LinkingConfiguration';

const Stack = createStackNavigator();
import Login from './Login/Login';
import Registration from './Login/Registration';
import CreateOrderScreen from '../screens/CreateOrder';
import ConfirmOrderScreen from '../screens/ConfirmOrder';
import OrderScreen from '../screens/OrderScreen';
import { useDispatch, useSelector } from 'react-redux';

function Main() {
  const [isLoading, setLoading] = useState(false);
  const isLoadingComplete = useCachedResources();
  const dispatch = useDispatch()
  const token = useSelector((state) => state.tokenSlice.token)
  // const products = useSelector((state) => state.products)

  useEffect(() => {
    setLoading(true)
    dispatch(getToken())
      .finally(() => setLoading(false))
  }, []);

  return !isLoadingComplete ? null :
    isLoading ? <ActivityIndicator /> :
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
        <View style={styles.container}>
          {Platform.OS === 'ios' && <StatusBar barStyle="dark-content" />}
          <NavigationContainer linking={LinkingConfiguration}>
            <Stack.Navigator>
              <Stack.Screen name="Root" component={BottomTabNavigator}
                options={{
                  headerRight: () => (
                    <View style={styles.logoutBtn}>
                      <Button
                        title="Выход"
                        onPress={() => dispatch(logout())}
                      />
                    </View>
                  ),
                }} />
              <Stack.Screen
                name="CreateOrder"
                component={CreateOrderScreen}
                options={{
                  title: 'Оформление заказа',
                  headerRight: () => (
                    <View style={styles.logoutBtn}>
                      <Button
                        title="Выход"
                        onPress={() => dispatch(logout())}
                      />
                    </View>
                  ),
                }}
              />
              <Stack.Screen
                name="ConfirmOrder"
                component={ConfirmOrderScreen}
                options={{
                  title: 'Подтверждение заказа',
                  headerRight: () => (
                    <View style={styles.logoutBtn}>
                      <Button
                        title="Выход"
                        onPress={() => dispatch(logout())}
                      />
                    </View>
                  ),
                }}
              />
              <Stack.Screen
                name="Order"
                component={OrderScreen}
                options={{
                  title: 'Просмотр заказа',
                  headerRight: () => (
                    <View style={styles.logoutBtn}>
                      <Button
                        title="Выход"
                        onPress={() => dispatch(logout())}
                      />
                    </View>
                  ),
                }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </View>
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
