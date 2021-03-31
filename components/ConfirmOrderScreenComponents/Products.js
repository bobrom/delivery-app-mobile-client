import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Text, View, Button, ScrollView, StyleSheet } from 'react-native';
import { Product } from './Product'
import { createOrder } from '../../redux/reducers/ordersSlice'

export const Products = ({ products, address, setModalVisible }) => {

  const cartProducts = useSelector((state) => state.cartSlice.cartProducts)
  const dispatch = useDispatch()

  function createOrderHandler(address) {
    let ids = [];
    cartProducts.forEach(product => {
      for (let i = 0; i < product.amount; i++) {
        ids.push(product.id);
      }
    });
    dispatch(createOrder(ids, address))
      .then(() => {
        setModalVisible(true);
      })
  }

  return (
    <ScrollView>
      {products.map(product => (
        <Product product={product} />
      ))}
      <View style={styles.addressTextContainer}>
        <Text style={styles.addressText}>Указанный вами адрес доставки: {address}</Text>
      </View>
      <View>
        <Button
          title={'Подтвердить заказ'}
          onPress={() => {
            createOrderHandler(address)
          }}
        />
      </View>
    </ScrollView>
  )

}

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