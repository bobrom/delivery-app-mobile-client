import React from 'react'
import { ScrollView, View, Button } from 'react-native';
import { Product } from '../CartScreenComponents/Product'

export const Products = ({ navigation, products }) => {
  return <ScrollView>
    {products.map(product => (
      <Product key={product.id} product={product} />
    ))}
    <View>
      <Button
        title={'Оформление заказа'}
        onPress={() => {
          navigation.navigate('CreateOrder')
        }}
      />
    </View>
  </ScrollView>
}