import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, ScrollView, View, ActivityIndicator, AsyncStorage, Button, Image } from 'react-native';
import { connect } from 'react-redux';
import env from '../env';

import { MonoText } from '../components/StyledText';

function CartScreen(props) {
  const [isLoading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  function getCartProducts() {
    fetch(env.BASE_URL + '/api/cart-products', {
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

  function removeProductFromCart(id) {
    /*fetch(env.BASE_URL + '/api/remove-from-cart/'+id, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+props.token
      }
    })
      .then((response) => response.json())
      .then((json) => {
        console.log(json);
      })
      .catch((error) => {
        console.error(error);
      });*/
    props.removeFromCart(id);
  }

  /*getCartProducts(value);*/

  return isLoading ?
    <ActivityIndicator/> :
    <Products removeProductFromCart={removeProductFromCart} navigation={props.navigation} products={props.cartProducts}/>
}

CartScreen.navigationOptions = {
  header: null,
};

function Products(props) {
  let productsList = props.products.map(product => (
    <Product key={product.id} product={product} navigation={props.navigation} removeProductFromCart={props.removeProductFromCart}/>
  ));
  return <ScrollView>
      {productsList}
      <View>
        <Button
          title={'Оформление заказа'}
          onPress={() => {
            props.navigation.navigate('CreateOrder')
          }}
        />
      </View>
  </ScrollView>
}


function Product({ product, navigation, removeProductFromCart }) {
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
      <View style={styles.btnBlock}>
        <Button
          title={'Удалить'}
          style={{marginTop: 15}}
          onPress={() => {
            removeProductFromCart(product.id);
          }}
        />
      </View>
    </View>
  );
}

function mapStateToProps(state) {
  return {
    lastRefresh: state.lastRefresh,
    cartProducts: state.cartProducts,
    token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {
    removeFromCart: (id) => dispatch({type: 'REMOVE_FROM_CART', id: id})
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(CartScreen)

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
