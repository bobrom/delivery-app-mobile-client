import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, ActivityIndicator, Image, View, ScrollView, TouchableHighlight, TextInput, Button, Modal, AsyncStorage} from 'react-native';
import { connect } from 'react-redux';
import env from '../env';

import { MonoText } from '../components/StyledText';


function HomeScreen(props) {
  const [isLoading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  function getProducts() {
    fetch(env.BASE_URL + '/api/products', {
      method: 'GET',
      headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: 'Bearer '+props.token
      }
    })
    .then((response) => response.json())
    .then((json) => {
      json.forEach(element => element.amount = "1");
      setData(json);
    })
    .catch((error) => {
      console.error(error);
    })
    .finally(() => setLoading(false));
  }

  function addProductToCart(product) {
    /*fetch(env.BASE_URL + '/api/add-to-cart/'+id+'/'+amount, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: 'Bearer '+props.token
      }
    })
      .then((response) => response.json())
      .then((json) => {
        setModalVisible(true);
        console.log(json);
      })
      .catch((error) => {
        console.error(error);
      });*/
    props.addToCart(product);
    setModalVisible(true);
  }

  useEffect(() => {
    getProducts();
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
            <Text style={styles.modalText}>Товар успешно добавлен в корзину!</Text>
            <TouchableHighlight
              style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
              onPress={() => {
                setModalVisible(!modalVisible);
              }}
            >
              <Text style={styles.textStyle}>Продолжить</Text>
            </TouchableHighlight>
            <TouchableHighlight
              style={{ ...styles.openButton, backgroundColor: "#2196F3" }}
              onPress={() => {
                setModalVisible(!modalVisible);
                props.navigation.navigate('Cart');
              }}
            >
              <Text style={styles.textStyle}>Перейти в корзину</Text>
            </TouchableHighlight>
          </View>
        </View>
      </Modal>
      <Products addProductToCart={addProductToCart} products={data}/>
    </View>
  }
}
HomeScreen.navigationOptions = {
  header: null,
};

function Products(props) {
  let productsList = props.products.map(product => (
    <Product key={product.id} product={product} addProductToCart={props.addProductToCart}/>
  ));

  return <ScrollView>
        {productsList}
    </ScrollView>
}


function Product({ product, addProductToCart }) {
  return (
    <View style={styles.productContainer}>
      <View style={styles.row}>
        <View style={styles.col}>
          <Image
            style={styles.productImage}
            source={{
              uri: 'https://2f0b7309.ngrok.io/'+product.image,
            }}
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
              <Text>Цена: {product.price} Р</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Text>Кол-во:</Text>
            </View>
            <View style={styles.col}>
              <TextInput
                style={styles.input}
                keyboardType = 'numeric'
                onChangeText = {(e)=> product.amount = e}
                defaultValue={product.amount}
              />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.btnBlock}>
        <Button
          title={'В корзину'}
          style={{marginTop: 15}}
          onPress={() => {
            addProductToCart(product);
          }}
        />
      </View>
    </View>
  );
}
function mapStateToProps(state) {
  return {
    token: state.token
  }
}

function mapDispatchToProps(dispatch) {
  return {
    addToCart: (product) => dispatch({type: 'ADD_TO_CART', product: product})
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen)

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
  productImage: {
    width: 100,
    height: 100,
  },
  input: {
    borderWidth: 1,
    borderColor: '#808080',
    textAlign: 'center'
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22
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
