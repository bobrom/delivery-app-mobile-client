import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Text, View, Button, ScrollView } from 'react-native';
import { styles } from './productStyles'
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