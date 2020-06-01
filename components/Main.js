import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StatusBar, StyleSheet, View, Text, Button, AsyncStorage } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import useCachedResources from '../hooks/useCachedResources';
import BottomTabNavigator from '../navigation/BottomTabNavigator';
import LinkingConfiguration from '../navigation/LinkingConfiguration';

const Stack = createStackNavigator();
import Login from './Login/Login';
import Registration from './Login/Registration';
import CreateOrderScreen from '../screens/CreateOrder';
import ConfirmOrderScreen from '../screens/ConfirmOrder';
import OrderScreen from '../screens/OrderScreen';
import { connect } from 'react-redux';
import env from '../env';

function Main(props) {
  const [isLoading, setLoading] = useState(true);
  const isLoadingComplete = useCachedResources();

  function getUserInfo(token) {
    fetch(env.BASE_URL + '/api/user', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+token
      }
    })
      .then((response) =>
        props.setToken(token)
      )
      .catch((error) => {
        console.error(error);
      })
      .finally(() => setLoading(false));
  }

  async function getToken() {
    try {
      const value = await AsyncStorage.getItem('authToken');
      console.log(value);
      if(value) {
        getUserInfo(value);
      }
    } catch(e) {
      // error reading value
    }
  }


  function logout(token) {
    fetch(env.BASE_URL + '/api/logout', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+token
      }
    })
      .then((response) => response.json())
      .then((json) => {
        AsyncStorage.setItem('authToken', false);
        props.removeToken();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  useEffect(() => {
    getToken();
  }, []);

  return !isLoadingComplete ? null :
    isLoading ? <ActivityIndicator/> :
    !props.token ? (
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
                                  onPress={() => {
                                    logout(props.token)
                                  }}
                                />
                              </View>
                            ),
                          }}/>
            <Stack.Screen
              name="CreateOrder"
              component={CreateOrderScreen}
              options={{
                title: 'Оформление заказа',
                headerRight: () => (
                  <View style={styles.logoutBtn}>
                    <Button
                      title="Выход"
                      onPress={() => {
                        logout(props.token)
                      }}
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
                      onPress={() => {
                        logout(props.token)
                      }}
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
                      onPress={() => {
                        logout(props.token)
                      }}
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

function mapStateToProps(state) {
  return {
    cartProducts: state.cartProducts,
    token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {
    removeToken: () => dispatch({type: 'REMOVE_TOKEN'}),
    setToken: (token) => dispatch({type: 'SET_TOKEN', value: token})
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(Main)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  logoutBtn: {
    marginRight: 10
  }
});
