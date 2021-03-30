import React from 'react'
import { Platform, StatusBar, View, Button, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CreateOrderScreen from '../../screens/CreateOrder';
import ConfirmOrderScreen from '../../screens/ConfirmOrder';
import OrderScreen from '../../screens/OrderScreen';
import { logout } from '../../redux/reducers/tokenSlice'
import BottomTabNavigator from '../../navigation/BottomTabNavigator';
import LinkingConfiguration from '../../navigation/LinkingConfiguration';
import { useDispatch } from 'react-redux';

const Stack = createStackNavigator();

const MainStacks = () => {

  const dispatch = useDispatch()

  return (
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
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  logoutBtn: {
    marginRight: 10
  }
});

export default MainStacks