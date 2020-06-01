import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, ActivityIndicator, View, FlatList, Button, AsyncStorage} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { connect } from 'react-redux';
import env from '../env';

import { MonoText } from '../components/StyledText';

const statusTypes = {
  1: 'Принят',
  2: 'Отправлен'
};

function OrdersScreen(props) {
  const [isLoading, setLoading] = useState(true);
  function getOrders() {
    fetch(env.BASE_URL + '/api/orders', {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+props.token
      }
    })
      .then((response) => response.json())
      .then((json) => {
        props.setOrders(json);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getOrders();
  }, []);

  if(isLoading) {
    return <ActivityIndicator/>
  } else {
    return <Orders orders={props.orders} navigation={props.navigation}/>
  }
}

OrdersScreen.navigationOptions = {
  header: null,
};

function Orders(props) {
  return (
    <View style={styles.container}>
      <FlatList
        data={props.orders}
        renderItem={({item, index}) => <View key={item.id} style={styles.orderItem}>
          <Text style={styles.orderCol}>{item.id}</Text>
          <Text style={styles.orderCol}>{item.address}</Text>
          <Text style={styles.orderCol}>{statusTypes[item.status]}</Text>
          <Button
            title={'Подробнее'}
            style={styles.orderColAction}
            onPress={() => {
              props.navigation.navigate('Order', { id: item.id })
            }}
          />
        </View>}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

function mapStateToProps(state) {
  return {
    lastRefresh: state.lastRefresh,
    orders: state.orders,
    token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {
    setOrders: (orders) => dispatch({type: 'SET_ORDERS', orders: orders})
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(OrdersScreen)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12
  },
  orderItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  orderCol: {
    flex: 2,
  },
  orderColAction: {
    flex: 2,
  }
});
