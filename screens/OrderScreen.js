import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, ActivityIndicator, View, ScrollView, Button, AsyncStorage} from 'react-native';
import { connect } from 'react-redux';
import env from '../env';

const statusTypes = {
  1: 'Принят',
  2: 'Отправлен'
};

function OrdersScreen(props) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  function getOrder(id) {
    fetch(env.BASE_URL + '/api/order/'+id, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+props.token
      }
    })
      .then((response) => response.json())
      .then((json) => {
        setData(json)
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => setLoading(false));
  }

  function onPress() {
    props.navigation.navigate('Root');
  }
  useEffect(() => {
    getOrder(props.route.params.id);
  }, []);

  if(isLoading) {
    return <ActivityIndicator/>
  } else {
    return (
      <ScrollView>
        <Text>Заказ №{data.id}</Text>
        <Text>Адрес доставки: {data.address}</Text>
        <Text>Статус заказа: {statusTypes[data.status]}</Text>
        <Products products={data.products}/>
        <Button title={'На главную'}
                onPress={onPress.bind(this)}
        />
      </ScrollView>
    )
  }
}

OrdersScreen.navigationOptions = {
  header: null,
};

function Products(props) {
  let productsList = props.products.map(product => (
    <Product key={product.id} product={product}/>
  ));
  return productsList
}

function Product({ product }) {
  return (
    <View style={styles.productContainer}>
      <View style={styles.row}>
        <View style={styles.col}>
          <Image
            source={{
              uri: 'https://2f0b7309.ngrok.io/'+product.image,
            }}
            style={styles.productImage}
          />
        </View>
        <View style={styles.col}>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>{product.name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Кол-во: {product.amount}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Цена: {product.price} Р</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Всего: {product.price * product.amount} Р</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

function mapStateToProps(state) {
  return {
    token: state.token,
    lastRefresh: state.lastRefresh
  }
}

function mapDispatchToProps(dispatch) {
  return {
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(OrdersScreen)

const styles = StyleSheet.create({
  productContainer: {
    padding: 15,
    margin: 15,
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  row: {
    flexDirection: 'row'
  },
  col: {

  },
  productImage: {
    width: 100,
    height: 100,
  },
  btnBlock: {
    //display: 'block'
  },
  productName: {
    //display: 'block'
    //fontSize: 17,
  },
  productNum: {
    //fontSize: 17,
  },
  productPrice: {
    //display: 'block'
    //fontSize: 17,
  }
});