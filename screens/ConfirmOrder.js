import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, ActivityIndicator, View, AsyncStorage, Image, Button, Modal, TouchableHighlight } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { connect } from 'react-redux';
import env from '../env';

import { MonoText } from '../components/StyledText';

function ConfirmOrderScreen(props) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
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

  function createOrder(address) {
    let ids = [];
    props.cartProducts.forEach(product => {
      for (let i = 0; i < product.amount; i++) {
        ids.push(product.id);
      }
    });

    fetch(env.BASE_URL + '/api/create-order', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+props.token
      },
      body: JSON.stringify({
        products: ids,
        address: address
      })
    })
      .then((response) => response.json())
      .then((json) => {
        console.log(json);
        props.clearCart();
        props.addOrder(json);
        setModalVisible(true);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  useEffect(() => {
    getCartProducts();
  }, []);

  if(isLoading) {
    return <ActivityIndicator/>
  } else {
    return <View>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          Alert.alert("Modal has been closed.");
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Заказ успешно создан!</Text>
            <TouchableHighlight
              style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
              onPress={() => {
                setModalVisible(!modalVisible);
                props.navigation.navigate('Root');
              }}
            >
              <Text style={styles.textStyle}>На главную</Text>
            </TouchableHighlight>
          </View>
        </View>
      </Modal>
      <Products products={data} navigation={props.navigation} address={props.route.params.address} createOrder={createOrder}/>
    </View>
  }
}

ConfirmOrderScreen.navigationOptions = {
  header: null,
};


function Products(props) {
  let productsList = props.products.map(product => (
    <Product product={product}/>
  ));
  return <ScrollView>
      {productsList}
      <View style={styles.addressTextContainer}>
        <Text style={styles.addressText}>Указанный вами адрес доставки: {props.address}</Text>
      </View>
      <View>
        <Button
          title={'Подтвердить заказ'}
          onPress={() => {
            props.createOrder(props.address)
          }}
        />
      </View>
  </ScrollView>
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
    cartProducts: state.cartProducts,
    lastRefresh: state.lastRefresh,
    token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {
    clearCart: (order) => dispatch({type: 'CLEAR_CART'}),
    addOrder: (order) => dispatch({type: 'ADD_ORDER', order: order}),
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(ConfirmOrderScreen)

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
  },
  addressTextContainer: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    marginBottom: 20
  },
  addressText: {
    fontSize: 17,
    textAlign: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  openButton: {
    backgroundColor: "#F194FF",
    borderRadius: 20,
    padding: 10,
    elevation: 2
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  }
});
